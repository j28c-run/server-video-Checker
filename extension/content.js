// Video Availability Checker - Universal Version
// Funciona con iframes Y videos HTML5 (incluso en reproductores personalizados)

class VideoAvailabilityChecker {
    constructor() {
        this.checked = false;
        this.init();
    }

    init() {
        console.log('[Video Checker] Extension loaded - Universal version');

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        if (!this.isVideoPage()) {
            console.log('[Video Checker] Not a video page');
            return;
        }

        console.log('[Video Checker] Video page detected');

        // Intentar varias veces porque el video puede cargar después
        setTimeout(() => this.checkCurrentVideo(), 1000);
        setTimeout(() => this.checkCurrentVideo(), 3000);
        setTimeout(() => this.checkCurrentVideo(), 5000);

        // Observar cambios
        this.observeVideoChanges();
    }

    isVideoPage() {
        const url = window.location.href.toLowerCase();
        return url.includes('/media/') ||
            url.includes('/watch') ||
            url.includes('/episode') ||
            url.includes('/episodio');
    }

    checkCurrentVideo() {
        if (this.checked) return; // Ya verificamos

        console.log('[Video Checker] Looking for video...');

        // 1. Buscar iframe de video embebido
        const videoIframe = document.querySelector('iframe[src*="dood"], iframe[src*="streamtape"], iframe[src*="uqload"], iframe[src*="myvidplay"], iframe[src*="mixdrop"], iframe[src*="filemoon"]');

        if (videoIframe) {
            console.log('[Video Checker] Found iframe:', videoIframe.src);
            this.checked = true;
            this.verifyIframeVideo(videoIframe.src);
            return;
        }

        // 2. Buscar video HTML5 de cualquier forma
        const videoElement = document.querySelector('video');

        if (videoElement) {
            console.log('[Video Checker] Found HTML5 video element');
            this.checked = true;
            this.showAvailableIndicator();
            return;
        }

        // 3. Buscar por clase de ArtPlayer u otros reproductores
        const artPlayer = document.querySelector('.art-video-player, .artplayer, [class*="player"]');
        if (artPlayer) {
            const nestedVideo = artPlayer.querySelector('video');
            if (nestedVideo) {
                console.log('[Video Checker] Found video in player container');
                this.checked = true;
                this.showAvailableIndicator();
                return;
            }
        }

        console.log('[Video Checker] No video found yet');
    }

    verifyIframeVideo(url) {
        console.log('[Video Checker] Verifying iframe video...');
        this.showCheckingIndicator();

        const testIframe = document.createElement('iframe');
        testIframe.style.cssText = 'position: absolute; width: 1px; height: 1px; opacity: 0; left: -9999px;';
        testIframe.src = url;

        let resolved = false;

        const timeout = setTimeout(() => {
            if (!resolved) {
                resolved = true;
                console.log('[Video Checker] Timeout');
                this.hideIndicator();
                if (testIframe.parentNode) document.body.removeChild(testIframe);
            }
        }, 10000);

        testIframe.onload = () => {
            if (!resolved) {
                resolved = true;
                clearTimeout(timeout);
                console.log('[Video Checker] Video loaded successfully');
                this.showAvailableIndicator();
                if (testIframe.parentNode) document.body.removeChild(testIframe);
            }
        };

        testIframe.onerror = () => {
            if (!resolved) {
                resolved = true;
                clearTimeout(timeout);
                console.log('[Video Checker] Video failed to load');
                this.hideIndicator();
                if (testIframe.parentNode) document.body.removeChild(testIframe);
            }
        };

        document.body.appendChild(testIframe);
    }

    showCheckingIndicator() {
        this.removeIndicator();

        const indicator = document.createElement('div');
        indicator.id = 'video-checker-indicator';
        indicator.innerHTML = `
            <span style="font-size: 20px;">🔍</span>
            <span>Verificando...</span>
        `;

        indicator.style.cssText = `
            position: fixed !important;
            top: 20px !important;
            right: 20px !important;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
            color: white !important;
            padding: 12px 20px !important;
            border-radius: 12px !important;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3) !important;
            z-index: 2147483647 !important;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
            font-size: 14px !important;
            font-weight: 600 !important;
            display: flex !important;
            align-items: center !important;
            gap: 8px !important;
        `;

        document.body.appendChild(indicator);
        console.log('[Video Checker] Checking indicator shown');
    }

    showAvailableIndicator() {
        this.removeIndicator();

        const indicator = document.createElement('div');
        indicator.id = 'video-checker-indicator';
        indicator.innerHTML = `
            <span style="font-size: 20px;">👑</span>
            <span>Video disponible</span>
        `;

        indicator.style.cssText = `
            position: fixed !important;
            top: 20px !important;
            right: 20px !important;
            background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%) !important;
            color: white !important;
            padding: 12px 20px !important;
            border-radius: 12px !important;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3) !important;
            z-index: 2147483647 !important;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
            font-size: 14px !important;
            font-weight: 600 !important;
            display: flex !important;
            align-items: center !important;
            gap: 8px !important;
            cursor: pointer !important;
        `;

        indicator.onclick = () => {
            indicator.style.opacity = '0';
            setTimeout(() => indicator.remove(), 300);
        };

        document.body.appendChild(indicator);
        console.log('[Video Checker] Available indicator shown - should be visible now!');
    }

    hideIndicator() {
        this.removeIndicator();
    }

    removeIndicator() {
        const existing = document.getElementById('video-checker-indicator');
        if (existing) {
            existing.remove();
        }
    }

    observeVideoChanges() {
        const observer = new MutationObserver(() => {
            if (!this.checked) {
                this.checkCurrentVideo();
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
}

// Inicializar
new VideoAvailabilityChecker();
