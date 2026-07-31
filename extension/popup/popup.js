// Popup Script

document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    loadStats();
    setupEventListeners();
});

function loadSettings() {
    chrome.storage.sync.get(['autoCheck', 'showBadges'], (result) => {
        document.getElementById('autoCheck').checked = result.autoCheck !== false;
        document.getElementById('showBadges').checked = result.showBadges !== false;
    });
}

function loadStats() {
    chrome.storage.local.get(['stats'], (result) => {
        const stats = result.stats || { total: 0, available: 0, unavailable: 0 };

        document.getElementById('totalChecked').textContent = stats.total || 0;
        document.getElementById('totalAvailable').textContent = stats.available || 0;
        document.getElementById('totalUnavailable').textContent = stats.unavailable || 0;
    });
}

function setupEventListeners() {
    // Auto check toggle
    document.getElementById('autoCheck').addEventListener('change', (e) => {
        chrome.storage.sync.set({ autoCheck: e.target.checked });
    });

    // Show badges toggle
    document.getElementById('showBadges').addEventListener('change', (e) => {
        chrome.storage.sync.set({ showBadges: e.target.checked });

        // Recargar la página actual para aplicar cambios
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            chrome.tabs.reload(tabs[0].id);
        });
    });

    // Check current page button
    document.getElementById('checkCurrentPage').addEventListener('click', () => {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            chrome.tabs.sendMessage(tabs[0].id, { action: 'recheckAll' });
            window.close();
        });
    });

    // Clear cache button
    document.getElementById('clearCache').addEventListener('click', () => {
        chrome.storage.local.set({ stats: { total: 0, available: 0, unavailable: 0 } });
        loadStats();

        // Notificar a content script para limpiar su caché
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            chrome.tabs.sendMessage(tabs[0].id, { action: 'clearCache' });
        });
    });

    // Help link
    document.getElementById('helpLink').addEventListener('click', (e) => {
        e.preventDefault();
        chrome.tabs.create({ url: 'https://github.com/your-repo/video-checker' });
    });
}
