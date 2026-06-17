/**
 * PWA Initialization
 * YM College Virtual Tour
 */

class PWAManager {
    constructor() {
        this.deferredPrompt = null;
        this.init();
    }

    init() {
        // Register service worker
        if ('serviceWorker' in navigator) {
            this.registerServiceWorker();
        }

        // Handle install prompt
        this.handleInstallPrompt();

        // Check if already installed
        this.checkIfInstalled();

        // Add to home screen button
        this.setupInstallButton();
    }

    // Register service worker
    async registerServiceWorker() {
        try {
            const registration = await navigator.serviceWorker.register('/frontend/service-worker.js');
            console.log('✅ Service Worker registered:', registration.scope);

            // Check for updates
            registration.addEventListener('updatefound', () => {
                const newWorker = registration.installing;
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        this.showUpdateNotification();
                    }
                });
            });
        } catch (error) {
            console.error('❌ Service Worker registration failed:', error);
        }
    }

    // Handle install prompt
    handleInstallPrompt() {
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPrompt = e;
            this.showInstallBanner();
        });

        window.addEventListener('appinstalled', () => {
            console.log('✅ PWA installed successfully');
            this.hideInstallBanner();
            this.showSuccessNotification('App installed successfully! 🎉');
        });
    }

    // Check if already installed
    checkIfInstalled() {
        if (window.matchMedia('(display-mode: standalone)').matches) {
            console.log('✅ Running as installed PWA');
            document.body.classList.add('pwa-installed');
        }
    }

    // Setup install button
    setupInstallButton() {
        const installBtn = document.getElementById('installPWA');
        if (installBtn) {
            installBtn.addEventListener('click', () => {
                this.promptInstall();
            });
        }
    }

    // Show install banner
    showInstallBanner() {
        const banner = document.createElement('div');
        banner.id = 'installBanner';
        banner.className = 'install-banner';
        banner.innerHTML = `
            <div class="install-banner-content">
                <div class="install-icon">
                    <i class="fas fa-mobile-alt"></i>
                </div>
                <div class="install-text">
                    <h4>Install YM Tour App</h4>
                    <p>Get quick access and offline support</p>
                </div>
                <div class="install-actions">
                    <button class="btn-install" onclick="pwaManager.promptInstall()">
                        Install
                    </button>
                    <button class="btn-close" onclick="pwaManager.hideInstallBanner()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(banner);

        setTimeout(() => {
            banner.classList.add('show');
        }, 1000);
    }

    // Hide install banner
    hideInstallBanner() {
        const banner = document.getElementById('installBanner');
        if (banner) {
            banner.classList.remove('show');
            setTimeout(() => banner.remove(), 300);
        }
    }

    // Prompt install
    async promptInstall() {
        if (!this.deferredPrompt) {
            this.showSuccessNotification('App is already installed or not available for installation');
            return;
        }

        this.deferredPrompt.prompt();
        const { outcome } = await this.deferredPrompt.userChoice;
        
        console.log(`User response: ${outcome}`);
        
        if (outcome === 'accepted') {
            this.hideInstallBanner();
        }
        
        this.deferredPrompt = null;
    }

    // Show update notification
    showUpdateNotification() {
        const notification = document.createElement('div');
        notification.className = 'update-notification';
        notification.innerHTML = `
            <div class="update-content">
                <i class="fas fa-sync-alt"></i>
                <span>New version available!</span>
                <button onclick="location.reload()">Update</button>
            </div>
        `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
    }

    // Show success notification
    showSuccessNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'pwa-notification success';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(notification);

        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Request notification permission
    async requestNotificationPermission() {
        if (!('Notification' in window)) {
            console.log('Notifications not supported');
            return false;
        }

        if (Notification.permission === 'granted') {
            return true;
        }

        if (Notification.permission !== 'denied') {
            const permission = await Notification.requestPermission();
            return permission === 'granted';
        }

        return false;
    }

    // Show notification
    async showNotification(title, options = {}) {
        const hasPermission = await this.requestNotificationPermission();
        
        if (hasPermission) {
            const registration = await navigator.serviceWorker.ready;
            registration.showNotification(title, {
                body: options.body || '',
                icon: options.icon || '/frontend/images/icon-192x192.png',
                badge: '/frontend/images/badge-72x72.png',
                vibrate: [200, 100, 200],
                ...options
            });
        }
    }

    // Enable offline mode
    enableOfflineMode() {
        window.addEventListener('online', () => {
            this.showSuccessNotification('Back online! 🌐');
            this.syncOfflineData();
        });

        window.addEventListener('offline', () => {
            this.showSuccessNotification('You are offline. Some features may be limited.');
        });
    }

    // Sync offline data
    async syncOfflineData() {
        if ('serviceWorker' in navigator && 'sync' in ServiceWorkerRegistration.prototype) {
            try {
                const registration = await navigator.serviceWorker.ready;
                await registration.sync.register('sync-data');
                console.log('✅ Background sync registered');
            } catch (error) {
                console.error('❌ Background sync failed:', error);
            }
        }
    }

    // Check connection speed
    checkConnectionSpeed() {
        if ('connection' in navigator) {
            const connection = navigator.connection;
            const effectiveType = connection.effectiveType;
            
            if (effectiveType === 'slow-2g' || effectiveType === '2g') {
                this.enableLowDataMode();
            }
        }
    }

    // Enable low data mode
    enableLowDataMode() {
        document.body.classList.add('low-data-mode');
        console.log('📶 Low data mode enabled');
    }
}

// Initialize PWA
const pwaManager = new PWAManager();

// Enable offline mode
pwaManager.enableOfflineMode();

// Check connection speed
pwaManager.checkConnectionSpeed();

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PWAManager;
}
