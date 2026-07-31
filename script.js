// Video Availability Checker - Main Script

class VideoChecker {
    constructor() {
        this.urlInput = document.getElementById('videoUrl');
        this.checkBtn = document.getElementById('checkBtn');
        this.statusSection = document.getElementById('statusSection');
        this.statusIcon = document.getElementById('statusIcon');
        this.statusTitle = document.getElementById('statusTitle');
        this.statusMessage = document.getElementById('statusMessage');
        this.videoDetails = document.getElementById('videoDetails');
        this.platformName = document.getElementById('platformName');
        this.videoStatus = document.getElementById('videoStatus');
        this.videoUrlDisplay = document.getElementById('videoUrlDisplay');
        this.previewSection = document.getElementById('previewSection');
        this.videoPreview = document.getElementById('videoPreview');

        this.init();
    }

    init() {
        this.checkBtn.addEventListener('click', () => this.checkVideo());
        this.urlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.checkVideo();
            }
        });
    }

    async checkVideo() {
        const url = this.urlInput.value.trim();

        if (!url) {
            this.showError('Por favor ingresa una URL de video');
            return;
        }

        // Validate URL format
        if (!this.isValidUrl(url)) {
            this.showError('Por favor ingresa una URL válida');
            return;
        }

        this.showLoading();
        this.checkBtn.disabled = true;

        try {
            const platform = this.detectPlatform(url);
            const result = await this.verifyVideo(url, platform);

            if (result.available) {
                this.showSuccess(result);
            } else {
                this.showUnavailable(result);
            }
        } catch (error) {
            this.showError(error.message || 'Error al verificar el video');
        } finally {
            this.checkBtn.disabled = false;
        }
    }

    isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    detectPlatform(url) {
        const urlLower = url.toLowerCase();

        if (urlLower.includes('youtube.com') || urlLower.includes('youtu.be')) {
            return 'youtube';
        } else if (urlLower.includes('vimeo.com')) {
            return 'vimeo';
        } else if (urlLower.includes('dailymotion.com') || urlLower.includes('dai.ly')) {
            return 'dailymotion';
        } else if (urlLower.includes('dood')) {
            return 'doodstream';
        } else if (urlLower.includes('streamtape')) {
            return 'streamtape';
        } else if (urlLower.includes('mixdrop')) {
            return 'mixdrop';
        } else if (urlLower.match(/\.(mp4|webm|ogg|mov)(\?|$)/i)) {
            return 'direct';
        } else {
            return 'unknown';
        }
    }

    async verifyVideo(url, platform) {
        switch (platform) {
            case 'youtube':
                return await this.checkYouTube(url);
            case 'vimeo':
                return await this.checkVimeo(url);
            case 'dailymotion':
                return await this.checkDailymotion(url);
            case 'doodstream':
            case 'streamtape':
            case 'mixdrop':
                return await this.checkEmbedPlatform(url, platform);
            case 'direct':
                return await this.checkDirectVideo(url);
            default:
                return await this.checkGenericEmbed(url);
        }
    }

    async checkYouTube(url) {
        const videoId = this.extractYouTubeId(url);

        if (!videoId) {
            throw new Error('No se pudo extraer el ID del video de YouTube');
        }

        try {
            // Try oEmbed API - most reliable for YouTube
            const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
            const response = await fetch(oembedUrl);

            if (response.ok) {
                const data = await response.json();
                return {
                    available: true,
                    platform: 'YouTube',
                    platformClass: 'youtube',
                    url: url,
                    embedUrl: `https://www.youtube.com/embed/${videoId}`,
                    title: data.title || 'Video de YouTube',
                    message: 'El video está disponible y se puede reproducir'
                };
            } else if (response.status === 404 || response.status === 401 || response.status === 403) {
                return {
                    available: false,
                    platform: 'YouTube',
                    platformClass: 'youtube',
                    url: url,
                    message: response.status === 404
                        ? 'El video no existe o ha sido eliminado'
                        : 'El video es privado o no está disponible en tu región'
                };
            }
        } catch (error) {
            console.log('YouTube oEmbed failed:', error);
        }

        // Fallback: try to load the page
        return await this.checkUrlAvailability(url, 'YouTube', 'youtube');
    }

    extractYouTubeId(url) {
        const patterns = [
            /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
            /youtube\.com\/watch\?.*v=([^&\n?#]+)/
        ];

        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match && match[1]) {
                return match[1];
            }
        }

        return null;
    }

    async checkVimeo(url) {
        const videoId = this.extractVimeoId(url);

        if (!videoId) {
            throw new Error('No se pudo extraer el ID del video de Vimeo');
        }

        try {
            const oembedUrl = `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${videoId}`;
            const response = await fetch(oembedUrl);

            if (response.ok) {
                const data = await response.json();
                return {
                    available: true,
                    platform: 'Vimeo',
                    platformClass: 'vimeo',
                    url: url,
                    embedUrl: `https://player.vimeo.com/video/${videoId}`,
                    title: data.title || 'Video de Vimeo',
                    message: 'El video está disponible y se puede reproducir'
                };
            } else {
                return {
                    available: false,
                    platform: 'Vimeo',
                    platformClass: 'vimeo',
                    url: url,
                    message: response.status === 404
                        ? 'El video no existe o ha sido eliminado'
                        : 'El video no está disponible o es privado'
                };
            }
        } catch (error) {
            return await this.checkUrlAvailability(url, 'Vimeo', 'vimeo');
        }
    }

    extractVimeoId(url) {
        const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
        return match ? match[1] : null;
    }

    async checkDailymotion(url) {
        const videoId = this.extractDailymotionId(url);

        if (!videoId) {
            throw new Error('No se pudo extraer el ID del video de Dailymotion');
        }

        const embedUrl = `https://www.dailymotion.com/embed/video/${videoId}`;
        return await this.checkUrlAvailability(embedUrl, 'Dailymotion', 'direct');
    }

    extractDailymotionId(url) {
        const patterns = [
            /dailymotion\.com\/video\/([^_\n?#]+)/,
            /dai\.ly\/([^_\n?#]+)/
        ];

        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match && match[1]) {
                return match[1];
            }
        }

        return null;
    }

    async checkEmbedPlatform(url, platform) {
        const platformNames = {
            'doodstream': 'DoodStream',
            'streamtape': 'StreamTape',
            'mixdrop': 'MixDrop'
        };

        return await this.checkUrlAvailability(url, platformNames[platform] || 'Plataforma de Video', 'direct');
    }

    async checkDirectVideo(url) {
        try {
            const response = await fetch(url, { method: 'HEAD' });

            if (response.ok) {
                const contentType = response.headers.get('content-type');
                const isVideo = contentType && contentType.startsWith('video/');

                if (isVideo) {
                    return {
                        available: true,
                        platform: 'Video Directo',
                        platformClass: 'direct',
                        url: url,
                        embedUrl: url,
                        isDirect: true,
                        message: 'El video está disponible y se puede reproducir'
                    };
                } else {
                    return {
                        available: false,
                        platform: 'Video Directo',
                        platformClass: 'direct',
                        url: url,
                        message: 'La URL no apunta a un archivo de video válido'
                    };
                }
            } else {
                return {
                    available: false,
                    platform: 'Video Directo',
                    platformClass: 'direct',
                    url: url,
                    message: `El servidor respondió con código ${response.status} - Video no disponible`
                };
            }
        } catch (error) {
            return await this.checkUrlAvailability(url, 'Video Directo', 'direct');
        }
    }

    async checkGenericEmbed(url) {
        return await this.checkUrlAvailability(url, 'Plataforma Desconocida', 'direct');
    }

    async checkUrlAvailability(url, platformName, platformClass) {
        try {
            // Method 1: Try to fetch the URL
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

            const response = await fetch(url, {
                method: 'GET',
                signal: controller.signal,
                mode: 'no-cors' // This allows us to make the request even with CORS
            });

            clearTimeout(timeoutId);

            // With no-cors, we can't read the response, but if it doesn't throw, the URL is reachable
            return {
                available: true,
                platform: platformName,
                platformClass: platformClass,
                url: url,
                embedUrl: url,
                message: 'El servidor responde. El video probablemente está disponible.',
                note: 'Verificación limitada por CORS. Revisa la vista previa para confirmar.'
            };

        } catch (error) {
            if (error.name === 'AbortError') {
                return {
                    available: false,
                    platform: platformName,
                    platformClass: platformClass,
                    url: url,
                    message: 'El servidor no responde (timeout). El video probablemente no está disponible.'
                };
            }

            // Network error - server might be down or URL is invalid
            return {
                available: false,
                platform: platformName,
                platformClass: platformClass,
                url: url,
                message: 'No se puede acceder al servidor. El video no está disponible o la URL es inválida.'
            };
        }
    }

    showLoading() {
        this.statusSection.classList.remove('hidden');
        this.statusIcon.className = 'status-icon loading';
        this.statusTitle.textContent = 'Verificando...';
        this.statusMessage.textContent = 'Por favor espera mientras verificamos el video';
        this.videoDetails.classList.add('hidden');
        this.previewSection.classList.add('hidden');
    }

    showSuccess(result) {
        this.statusIcon.className = 'status-icon success';
        this.statusTitle.textContent = '✓ Video Disponible';
        this.statusMessage.textContent = result.message;

        if (result.note) {
            this.statusMessage.textContent += ' ' + result.note;
        }

        // Show details
        this.videoDetails.classList.remove('hidden');
        this.platformName.textContent = result.platform;
        this.videoStatus.textContent = 'Disponible ✓';
        this.videoStatus.style.color = '#00f2fe';
        this.videoUrlDisplay.textContent = result.url;

        // Show preview
        if (result.embedUrl) {
            this.showPreview(result);
        }
    }

    showUnavailable(result) {
        this.statusIcon.className = 'status-icon error';
        this.statusTitle.textContent = '✕ Video No Disponible';
        this.statusMessage.textContent = result.message;

        // Show details
        this.videoDetails.classList.remove('hidden');
        this.platformName.textContent = result.platform;
        this.videoStatus.textContent = 'No Disponible ✕';
        this.videoStatus.style.color = '#fa709a';
        this.videoUrlDisplay.textContent = result.url;

        this.previewSection.classList.add('hidden');
    }

    showError(message) {
        this.statusSection.classList.remove('hidden');
        this.statusIcon.className = 'status-icon error';
        this.statusTitle.textContent = 'Error';
        this.statusMessage.textContent = message;
        this.videoDetails.classList.add('hidden');
        this.previewSection.classList.add('hidden');
    }

    showPreview(result) {
        this.previewSection.classList.remove('hidden');

        if (result.isDirect) {
            // For direct video URLs, use HTML5 video player
            this.videoPreview.innerHTML = `
                <video controls style="width: 100%; height: 100%;">
                    <source src="${result.embedUrl}" type="video/mp4">
                    Tu navegador no soporta el elemento de video.
                </video>
            `;
        } else {
            // For embedded videos, use iframe
            this.videoPreview.innerHTML = `
                <iframe 
                    src="${result.embedUrl}" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen
                    style="width: 100%; height: 100%;">
                </iframe>
            `;
        }
    }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new VideoChecker();
});
