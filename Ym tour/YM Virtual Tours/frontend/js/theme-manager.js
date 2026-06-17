/**
 * Theme Manager - Dark Mode & Reading Mode
 * YM College Virtual Tour
 */

class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.readingMode = localStorage.getItem('reading_mode') === 'true';
        this.fontSize = localStorage.getItem('font_size') || 'medium';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        if (this.readingMode) {
            this.enableReadingMode();
        }
        this.applyFontSize(this.fontSize);
        this.createThemeToggle();
        this.setupKeyboardShortcuts();
    }

    // Create theme toggle with dropdown menu
    createThemeToggle() {
        const toggle = document.createElement('div');
        toggle.id = 'themeToggle';
        toggle.className = 'theme-toggle-container';
        toggle.innerHTML = `
            <button class="theme-menu-btn" id="themeMenuBtn" title="Theme Options">
                <i class="fas fa-palette"></i>
            </button>
            <div class="theme-dropdown" id="themeDropdown">
                <div class="theme-option" data-theme="light">
                    <i class="fas fa-sun"></i>
                    <span>Light Mode</span>
                </div>
                <div class="theme-option" data-theme="dark">
                    <i class="fas fa-moon"></i>
                    <span>Dark Mode</span>
                </div>
                <div class="theme-option reading-option">
                    <i class="fas fa-book-reader"></i>
                    <span>Reading Mode</span>
                </div>
            </div>
        `;
        document.body.appendChild(toggle);

        // Toggle dropdown
        const menuBtn = document.getElementById('themeMenuBtn');
        const dropdown = document.getElementById('themeDropdown');
        
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            dropdown.classList.remove('show');
        });

        // Theme options click
        document.querySelectorAll('.theme-option[data-theme]').forEach(option => {
            option.addEventListener('click', (e) => {
                const theme = e.currentTarget.getAttribute('data-theme');
                this.switchTheme(theme);
                dropdown.classList.remove('show');
            });
        });

        // Reading mode option
        document.querySelector('.reading-option').addEventListener('click', () => {
            this.toggleReadingMode();
            dropdown.classList.remove('show');
        });

        this.updateThemeButtons();
    }

    // Switch theme
    switchTheme(theme) {
        this.currentTheme = theme;
        localStorage.setItem('theme', theme);
        this.applyTheme(theme);
        this.updateThemeButtons();
        this.showNotification(`${theme.charAt(0).toUpperCase() + theme.slice(1)} mode activated`);
    }

    // Apply theme
    applyTheme(theme) {
        document.body.classList.remove('light-theme', 'dark-theme');
        document.body.classList.add(`${theme}-theme`);
        
        // Update meta theme color
        let metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.content = theme === 'dark' ? '#1a1a1a' : '#667eea';
        }
    }

    // Toggle reading mode
    toggleReadingMode() {
        this.readingMode = !this.readingMode;
        localStorage.setItem('reading_mode', this.readingMode);
        
        if (this.readingMode) {
            this.enableReadingMode();
            this.showNotification('Reading mode enabled');
        } else {
            this.disableReadingMode();
            this.showNotification('Reading mode disabled');
        }
        
        this.updateThemeButtons();
    }

    // Enable reading mode
    enableReadingMode() {
        document.body.classList.add('reading-mode');
        
        // Create reading mode toolbar if on blog page
        if (this.isContentPage()) {
            this.createReadingToolbar();
        }
    }

    // Disable reading mode
    disableReadingMode() {
        document.body.classList.remove('reading-mode');
        const toolbar = document.querySelector('.reading-toolbar');
        if (toolbar) toolbar.remove();
    }

    // Check if current page has content
    isContentPage() {
        return document.querySelector('article, .blog-content, .post-content, main');
    }

    // Create reading mode toolbar
    createReadingToolbar() {
        if (document.querySelector('.reading-toolbar')) return;

        const toolbar = document.createElement('div');
        toolbar.className = 'reading-toolbar';
        toolbar.innerHTML = `
            <div class="reading-controls">
                <button class="reading-control-btn" onclick="themeManager.decreaseFontSize()" title="Decrease font size">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="font-size-label">Font Size</span>
                <button class="reading-control-btn" onclick="themeManager.increaseFontSize()" title="Increase font size">
                    <i class="fas fa-plus"></i>
                </button>
                <div class="toolbar-divider"></div>
                <button class="reading-control-btn" onclick="themeManager.toggleLineHeight()" title="Line spacing">
                    <i class="fas fa-align-justify"></i>
                </button>
                <button class="reading-control-btn" onclick="themeManager.toggleFocusMode()" title="Focus mode">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="reading-control-btn" onclick="themeManager.printContent()" title="Print">
                    <i class="fas fa-print"></i>
                </button>
            </div>
        `;
        document.body.appendChild(toolbar);
    }

    // Font size controls
    increaseFontSize() {
        const sizes = ['small', 'medium', 'large', 'xlarge'];
        const currentIndex = sizes.indexOf(this.fontSize);
        if (currentIndex < sizes.length - 1) {
            this.fontSize = sizes[currentIndex + 1];
            this.applyFontSize(this.fontSize);
            localStorage.setItem('font_size', this.fontSize);
        }
    }

    decreaseFontSize() {
        const sizes = ['small', 'medium', 'large', 'xlarge'];
        const currentIndex = sizes.indexOf(this.fontSize);
        if (currentIndex > 0) {
            this.fontSize = sizes[currentIndex - 1];
            this.applyFontSize(this.fontSize);
            localStorage.setItem('font_size', this.fontSize);
        }
    }

    applyFontSize(size) {
        document.body.classList.remove('font-small', 'font-medium', 'font-large', 'font-xlarge');
        document.body.classList.add(`font-${size}`);
    }

    // Toggle line height
    toggleLineHeight() {
        document.body.classList.toggle('increased-line-height');
        const isIncreased = document.body.classList.contains('increased-line-height');
        this.showNotification(isIncreased ? 'Line spacing increased' : 'Line spacing normal');
    }

    // Toggle focus mode
    toggleFocusMode() {
        document.body.classList.toggle('focus-mode');
        const isFocus = document.body.classList.contains('focus-mode');
        this.showNotification(isFocus ? 'Focus mode enabled' : 'Focus mode disabled');
    }

    // Print content
    printContent() {
        window.print();
    }

    // Update theme buttons
    updateThemeButtons() {
        document.querySelectorAll('.theme-option').forEach(option => {
            option.classList.remove('active');
        });

        const activeThemeOption = document.querySelector(`.theme-option[data-theme="${this.currentTheme}"]`);
        if (activeThemeOption) {
            activeThemeOption.classList.add('active');
        }

        if (this.readingMode) {
            document.querySelector('.reading-option').classList.add('active');
        } else {
            document.querySelector('.reading-option')?.classList.remove('active');
        }
    }

    // Keyboard shortcuts
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+L - Light mode
            if (e.ctrlKey && e.key === 'l') {
                e.preventDefault();
                this.switchTheme('light');
            }
            
            // Ctrl+D - Dark mode
            if (e.ctrlKey && e.key === 'd') {
                e.preventDefault();
                this.switchTheme('dark');
            }
            
            // Ctrl+R - Reading mode
            if (e.ctrlKey && e.key === 'r') {
                e.preventDefault();
                this.toggleReadingMode();
            }

            // Ctrl+Plus - Increase font
            if (e.ctrlKey && (e.key === '+' || e.key === '=')) {
                e.preventDefault();
                this.increaseFontSize();
            }

            // Ctrl+Minus - Decrease font
            if (e.ctrlKey && e.key === '-') {
                e.preventDefault();
                this.decreaseFontSize();
            }
        });
    }

    // Show notification
    showNotification(message) {
        const existing = document.querySelector('.theme-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'theme-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(notification);

        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    // Auto dark mode based on time
    enableAutoDarkMode() {
        const hour = new Date().getHours();
        if (hour >= 19 || hour < 6) {
            this.switchTheme('dark');
        } else {
            this.switchTheme('light');
        }
    }

    // Get current theme
    getCurrentTheme() {
        return this.currentTheme;
    }

    // Get reading mode status
    isReadingMode() {
        return this.readingMode;
    }
}

// Initialize theme manager
const themeManager = new ThemeManager();

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThemeManager;
}
