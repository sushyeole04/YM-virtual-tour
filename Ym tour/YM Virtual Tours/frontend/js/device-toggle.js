/**
 * Device Mode Toggle System
 * YM College Virtual Tour
 * Allows switching between Mobile and Desktop views
 */

class DeviceToggle {
    constructor() {
        this.currentMode = this.detectDevice();
        this.mobileBreakpoint = 768;
        this.init();
    }

    init() {
        this.createToggleButton();
        this.applyMode(this.currentMode);
        this.setupEventListeners();
        
        // Save preference
        const savedMode = localStorage.getItem('device_mode');
        if (savedMode) {
            this.switchMode(savedMode);
        }
    }

    // Detect device type
    detectDevice() {
        const width = window.innerWidth;
        const userAgent = navigator.userAgent.toLowerCase();
        const isMobile = /mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
        
        // Check if mobile device or small screen
        if (isMobile || width <= this.mobileBreakpoint) {
            return 'mobile';
        }
        return 'desktop';
    }

    // Create toggle button - Single button with dropdown
    createToggleButton() {
        const button = document.createElement('div');
        button.id = 'deviceToggle';
        button.className = 'device-toggle-container';
        button.innerHTML = `
            <button class="device-menu-btn" id="deviceMenuBtn" title="Device Mode">
                <i class="fas fa-laptop"></i>
            </button>
            <div class="device-dropdown" id="deviceDropdown">
                <div class="device-option" data-mode="desktop">
                    <i class="fas fa-desktop"></i>
                    <span>Desktop</span>
                </div>
                <div class="device-option" data-mode="mobile">
                    <i class="fas fa-mobile-alt"></i>
                    <span>Mobile</span>
                </div>
            </div>
        `;
        document.body.appendChild(button);
    }

    // Setup event listeners
    setupEventListeners() {
        // Toggle dropdown
        const menuBtn = document.getElementById('deviceMenuBtn');
        const dropdown = document.getElementById('deviceDropdown');
        
        if (menuBtn && dropdown) {
            menuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdown.classList.toggle('show');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', () => {
                dropdown.classList.remove('show');
            });

            // Device option clicks
            document.querySelectorAll('.device-option').forEach(option => {
                option.addEventListener('click', (e) => {
                    const mode = e.currentTarget.getAttribute('data-mode');
                    this.switchMode(mode);
                    dropdown.classList.remove('show');
                });
            });
        }

        // Window resize
        window.addEventListener('resize', () => {
            this.updateScreenSize();
            
            // Auto-switch on resize if not manually set
            const manualMode = localStorage.getItem('manual_mode');
            if (!manualMode) {
                const detectedMode = this.detectDevice();
                if (detectedMode !== this.currentMode) {
                    this.switchMode(detectedMode, false);
                }
            }
        });

        // Keyboard shortcut: Ctrl + M
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'm') {
                e.preventDefault();
                const newMode = this.currentMode === 'desktop' ? 'mobile' : 'desktop';
                this.switchMode(newMode);
            }
        });
    }

    // Switch mode
    switchMode(mode, manual = true) {
        this.currentMode = mode;
        
        // Save preference
        localStorage.setItem('device_mode', mode);
        if (manual) {
            localStorage.setItem('manual_mode', 'true');
        }

        // Apply mode
        this.applyMode(mode);
        this.updateUI(mode);
        
        // Show notification
        this.showNotification(`Switched to ${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode`);
    }

    // Apply mode to body
    applyMode(mode) {
        document.body.classList.remove('mobile-mode', 'desktop-mode');
        document.body.classList.add(`${mode}-mode`);

        // Set viewport for mobile mode
        if (mode === 'mobile') {
            this.setMobileViewport();
        } else {
            this.setDesktopViewport();
        }
    }

    // Set mobile viewport (404x642 as requested)
    setMobileViewport() {
        let viewport = document.querySelector('meta[name="viewport"]');
        if (!viewport) {
            viewport = document.createElement('meta');
            viewport.name = 'viewport';
            document.head.appendChild(viewport);
        }
        viewport.content = 'width=device-width, initial-scale=1.0';
        
        // Add mobile container and wrap content
        if (!document.querySelector('.mobile-container')) {
            const container = document.createElement('div');
            container.className = 'mobile-container';
            
            // Get all body children except toggle button
            const children = Array.from(document.body.children).filter(child => 
                !child.classList.contains('device-toggle-btn') && 
                !child.classList.contains('device-notification')
            );
            
            // Move all content into container
            children.forEach(child => {
                container.appendChild(child);
            });
            
            document.body.appendChild(container);
        }
    }

    // Set desktop viewport
    setDesktopViewport() {
        let viewport = document.querySelector('meta[name="viewport"]');
        if (viewport) {
            viewport.content = 'width=device-width, initial-scale=1.0';
        }
        
        // Remove mobile container if exists
        const container = document.querySelector('.mobile-container');
        if (container) {
            // Move all children back to body
            while (container.firstChild) {
                document.body.insertBefore(container.firstChild, container);
            }
            container.remove();
        }
    }

    // Update UI
    updateUI(mode) {
        // Update buttons
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-mode') === mode) {
                btn.classList.add('active');
            }
        });

        // Update info text
        const modeText = document.querySelector('.current-mode');
        if (modeText) {
            modeText.textContent = `${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode`;
        }
    }

    // Update screen size display
    updateScreenSize() {
        const sizeDisplay = document.querySelector('.screen-size');
        if (sizeDisplay) {
            sizeDisplay.textContent = `${window.innerWidth}×${window.innerHeight}`;
        }
    }

    // Show notification
    showNotification(message) {
        // Remove existing notification
        const existing = document.querySelector('.device-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'device-notification';
        notification.innerHTML = `
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(notification);

        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    // Get current mode
    getCurrentMode() {
        return this.currentMode;
    }

    // Reset to auto-detect
    resetToAuto() {
        localStorage.removeItem('manual_mode');
        const detectedMode = this.detectDevice();
        this.switchMode(detectedMode, false);
        this.showNotification('Auto-detect enabled');
    }
}

// Initialize device toggle
const deviceToggle = new DeviceToggle();

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DeviceToggle;
}
