// Background Service Worker

chrome.runtime.onInstalled.addListener(() => {
    console.log('Video Availability Checker installed');

    // Configuración por defecto
    chrome.storage.sync.set({
        autoCheck: true,
        timeout: 15000,
        cacheTime: 300000 // 5 minutos
    });
});

// Escuchar mensajes de content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'checkVideo') {
        // Aquí podríamos agregar lógica adicional si es necesario
        sendResponse({ success: true });
    }
    return true;
});
