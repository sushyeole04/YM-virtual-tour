/**
 * Advanced Translation System
 * YM College Virtual Tour
 * Supports: English, Nepali, Hindi, Marathi, Spanish, Arabic
 */

class Translator {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'en';
        this.translations = {};
        this.init();
    }

    init() {
        this.loadTranslations();
        this.createLanguageSelector();
        this.applyLanguage(this.currentLang);
    }

    // Load all translations
    loadTranslations() {
        this.translations = {
            en: {
                // Navigation
                'nav.home': 'Home',
                'nav.about': 'About Us',
                'nav.programs': 'Programs',
                'nav.blogs': 'Blogs',
                'nav.student': 'Student Voice',
                'nav.login': 'Login',
                
                // Hero Section
                'hero.title': 'Welcome to Yashwantrao Mohite College',
                'hero.subtitle': 'Experience our world-class campus through immersive 360° virtual tours',
                'hero.tour': 'Start 360° Tour',
                'hero.apply': 'Apply for Admission',
                
                // Features
                'features.title': 'Why Choose YM College Virtual Tour?',
                'features.360.title': '360° Virtual Tours',
                'features.360.desc': 'Explore every corner of our campus with immersive panoramic views',
                'features.interactive.title': 'Interactive Experience',
                'features.interactive.desc': 'Click on hotspots to learn more about facilities and departments',
                'features.accessible.title': 'Accessible Anywhere',
                'features.accessible.desc': 'Tour our campus from the comfort of your home, anytime',
                'features.detailed.title': 'Detailed Information',
                'features.detailed.desc': 'Get comprehensive details about each facility and department',
                
                // Stats
                'stats.students': 'Students',
                'stats.faculty': 'Faculty Members',
                'stats.departments': 'Departments',
                'stats.accreditation': 'NAAC A++ Accredited',
                
                // Departments
                'dept.title': 'Explore Our Departments',
                'dept.viewDetails': 'View Details',
                'dept.students': 'Students',
                'dept.faculty': 'Faculty',
                
                // Footer
                'footer.about': 'About',
                'footer.contact': 'Contact',
                'footer.privacy': 'Privacy Policy',
                'footer.terms': 'Terms of Service',
                'footer.copyright': '© 2024 YM College. All rights reserved.',
                
                // Common
                'common.loading': 'Loading...',
                'common.search': 'Search...',
                'common.readMore': 'Read More',
                'common.learnMore': 'Learn More',
            },
            
            ne: {
                // Nepali
                'nav.home': 'गृहपृष्ठ',
                'nav.about': 'हाम्रो बारेमा',
                'nav.programs': 'कार्यक्रमहरू',
                'nav.blogs': 'ब्लगहरू',
                'nav.student': 'विद्यार्थी आवाज',
                'nav.login': 'लगइन',
                
                'hero.title': 'यशवन्तराव मोहिते कलेजमा स्वागत छ',
                'hero.subtitle': 'हाम्रो विश्व-स्तरीय क्याम्पसलाई ३६०° भर्चुअल टुरमार्फत अनुभव गर्नुहोस्',
                'hero.tour': '३६०° टुर सुरु गर्नुहोस्',
                'hero.apply': 'भर्नाको लागि आवेदन दिनुहोस्',
                
                'features.title': 'किन YM कलेज भर्चुअल टुर छान्ने?',
                'features.360.title': '३६०° भर्चुअल टुरहरू',
                'features.360.desc': 'हाम्रो क्याम्पसको हरेक कुनालाई इमर्सिभ प्यानोरामिक दृश्यहरूसँग अन्वेषण गर्नुहोस्',
                'features.interactive.title': 'अन्तरक्रियात्मक अनुभव',
                'features.interactive.desc': 'सुविधाहरू र विभागहरूको बारेमा थप जान्न हटस्पटहरूमा क्लिक गर्नुहोस्',
                'features.accessible.title': 'जहाँसुकै पहुँचयोग्य',
                'features.accessible.desc': 'आफ्नो घरको आरामबाट, जुनसुकै समय हाम्रो क्याम्पस भ्रमण गर्नुहोस्',
                'features.detailed.title': 'विस्तृत जानकारी',
                'features.detailed.desc': 'प्रत्येक सुविधा र विभागको बारेमा व्यापक विवरणहरू प्राप्त गर्नुहोस्',
                
                'stats.students': 'विद्यार्थीहरू',
                'stats.faculty': 'शिक्षक सदस्यहरू',
                'stats.departments': 'विभागहरू',
                'stats.accreditation': 'NAAC A++ मान्यता प्राप्त',
                
                'dept.title': 'हाम्रा विभागहरू अन्वेषण गर्नुहोस्',
                'dept.viewDetails': 'विवरण हेर्नुहोस्',
                'dept.students': 'विद्यार्थीहरू',
                'dept.faculty': 'शिक्षकहरू',
                
                'footer.copyright': '© २०२४ YM कलेज। सर्वाधिकार सुरक्षित।',
                
                'common.loading': 'लोड हुँदैछ...',
                'common.search': 'खोज्नुहोस्...',
                'common.readMore': 'थप पढ्नुहोस्',
                'common.learnMore': 'थप जान्नुहोस्',
            },
            
            hi: {
                // Hindi
                'nav.home': 'होम',
                'nav.about': 'हमारे बारे में',
                'nav.programs': 'कार्यक्रम',
                'nav.blogs': 'ब्लॉग',
                'nav.student': 'छात्र आवाज',
                'nav.login': 'लॉगिन',
                
                'hero.title': 'यशवंतराव मोहिते कॉलेज में आपका स्वागत है',
                'hero.subtitle': 'हमारे विश्व-स्तरीय कैंपस को इमर्सिव 360° वर्चुअल टूर के माध्यम से अनुभव करें',
                'hero.tour': '360° टूर शुरू करें',
                'hero.apply': 'प्रवेश के लिए आवेदन करें',
                
                'features.title': 'YM कॉलेज वर्चुअल टूर क्यों चुनें?',
                'features.360.title': '360° वर्चुअल टूर',
                'features.360.desc': 'इमर्सिव पैनोरमिक दृश्यों के साथ हमारे कैंपस के हर कोने का अन्वेषण करें',
                'features.interactive.title': 'इंटरैक्टिव अनुभव',
                'features.interactive.desc': 'सुविधाओं और विभागों के बारे में अधिक जानने के लिए हॉटस्पॉट पर क्लिक करें',
                'features.accessible.title': 'कहीं भी सुलभ',
                'features.accessible.desc': 'अपने घर के आराम से, किसी भी समय हमारे कैंपस का दौरा करें',
                'features.detailed.title': 'विस्तृत जानकारी',
                'features.detailed.desc': 'प्रत्येक सुविधा और विभाग के बारे में व्यापक विवरण प्राप्त करें',
                
                'stats.students': 'छात्र',
                'stats.faculty': 'संकाय सदस्य',
                'stats.departments': 'विभाग',
                'stats.accreditation': 'NAAC A++ मान्यता प्राप्त',
                
                'dept.title': 'हमारे विभागों का अन्वेषण करें',
                'dept.viewDetails': 'विवरण देखें',
                'dept.students': 'छात्र',
                'dept.faculty': 'संकाय',
                
                'footer.copyright': '© 2024 YM कॉलेज। सर्वाधिकार सुरक्षित।',
                
                'common.loading': 'लोड हो रहा है...',
                'common.search': 'खोजें...',
                'common.readMore': 'और पढ़ें',
                'common.learnMore': 'और जानें',
            },
            
            mr: {
                // Marathi
                'nav.home': 'मुख्यपृष्ठ',
                'nav.about': 'आमच्याबद्दल',
                'nav.programs': 'कार्यक्रम',
                'nav.blogs': 'ब्लॉग',
                'nav.student': 'विद्यार्थी आवाज',
                'nav.login': 'लॉगिन',
                
                'hero.title': 'यशवंतराव मोहिते महाविद्यालयात आपले स्वागत आहे',
                'hero.subtitle': 'आमच्या जागतिक दर्जाच्या कॅम्पसचा 360° व्हर्च्युअल टूरद्वारे अनुभव घ्या',
                'hero.tour': '360° टूर सुरू करा',
                'hero.apply': 'प्रवेशासाठी अर्ज करा',
                
                'features.title': 'YM कॉलेज व्हर्च्युअल टूर का निवडावा?',
                'features.360.title': '360° व्हर्च्युअल टूर',
                'features.360.desc': 'इमर्सिव्ह पॅनोरॅमिक दृश्यांसह आमच्या कॅम्पसच्या प्रत्येक कोपऱ्याचा शोध घ्या',
                'features.interactive.title': 'परस्परसंवादी अनुभव',
                'features.interactive.desc': 'सुविधा आणि विभागांबद्दल अधिक जाणून घेण्यासाठी हॉटस्पॉटवर क्लिक करा',
                'features.accessible.title': 'कुठेही प्रवेशयोग्य',
                'features.accessible.desc': 'तुमच्या घराच्या आरामात, कोणत्याही वेळी आमच्या कॅम्पसला भेट द्या',
                'features.detailed.title': 'तपशीलवार माहिती',
                'features.detailed.desc': 'प्रत्येक सुविधा आणि विभागाबद्दल सर्वसमावेशक तपशील मिळवा',
                
                'stats.students': 'विद्यार्थी',
                'stats.faculty': 'शिक्षक सदस्य',
                'stats.departments': 'विभाग',
                'stats.accreditation': 'NAAC A++ मान्यताप्राप्त',
                
                'dept.title': 'आमचे विभाग एक्सप्लोर करा',
                'dept.viewDetails': 'तपशील पहा',
                'dept.students': 'विद्यार्थी',
                'dept.faculty': 'शिक्षक',
                
                'footer.copyright': '© 2024 YM कॉलेज। सर्व हक्क राखीव।',
                
                'common.loading': 'लोड होत आहे...',
                'common.search': 'शोधा...',
                'common.readMore': 'अधिक वाचा',
                'common.learnMore': 'अधिक जाणून घ्या',
            },
            
            es: {
                // Spanish
                'nav.home': 'Inicio',
                'nav.about': 'Sobre Nosotros',
                'nav.programs': 'Programas',
                'nav.blogs': 'Blogs',
                'nav.student': 'Voz Estudiantil',
                'nav.login': 'Iniciar Sesión',
                
                'hero.title': 'Bienvenido al Colegio Yashwantrao Mohite',
                'hero.subtitle': 'Experimenta nuestro campus de clase mundial a través de tours virtuales inmersivos de 360°',
                'hero.tour': 'Iniciar Tour 360°',
                'hero.apply': 'Solicitar Admisión',
                
                'features.title': '¿Por qué elegir el Tour Virtual del Colegio YM?',
                'features.360.title': 'Tours Virtuales 360°',
                'features.360.desc': 'Explora cada rincón de nuestro campus con vistas panorámicas inmersivas',
                'features.interactive.title': 'Experiencia Interactiva',
                'features.interactive.desc': 'Haz clic en los puntos de acceso para aprender más sobre instalaciones y departamentos',
                'features.accessible.title': 'Accesible en Cualquier Lugar',
                'features.accessible.desc': 'Visita nuestro campus desde la comodidad de tu hogar, en cualquier momento',
                'features.detailed.title': 'Información Detallada',
                'features.detailed.desc': 'Obtén detalles completos sobre cada instalación y departamento',
                
                'stats.students': 'Estudiantes',
                'stats.faculty': 'Miembros del Profesorado',
                'stats.departments': 'Departamentos',
                'stats.accreditation': 'Acreditado NAAC A++',
                
                'dept.title': 'Explora Nuestros Departamentos',
                'dept.viewDetails': 'Ver Detalles',
                'dept.students': 'Estudiantes',
                'dept.faculty': 'Profesorado',
                
                'footer.copyright': '© 2024 Colegio YM. Todos los derechos reservados.',
                
                'common.loading': 'Cargando...',
                'common.search': 'Buscar...',
                'common.readMore': 'Leer Más',
                'common.learnMore': 'Aprender Más',
            },
            
            ar: {
                // Arabic
                'nav.home': 'الرئيسية',
                'nav.about': 'معلومات عنا',
                'nav.programs': 'البرامج',
                'nav.blogs': 'المدونات',
                'nav.student': 'صوت الطالب',
                'nav.login': 'تسجيل الدخول',
                
                'hero.title': 'مرحباً بكم في كلية ياشوانتراو موهيتي',
                'hero.subtitle': 'اختبر حرمنا الجامعي ذو المستوى العالمي من خلال جولات افتراضية غامرة بزاوية 360 درجة',
                'hero.tour': 'ابدأ جولة 360°',
                'hero.apply': 'التقدم للقبول',
                
                'features.title': 'لماذا تختار جولة كلية YM الافتراضية؟',
                'features.360.title': 'جولات افتراضية 360°',
                'features.360.desc': 'استكشف كل زاوية من حرمنا الجامعي بمناظر بانورامية غامرة',
                'features.interactive.title': 'تجربة تفاعلية',
                'features.interactive.desc': 'انقر على النقاط الساخنة لمعرفة المزيد عن المرافق والأقسام',
                'features.accessible.title': 'يمكن الوصول إليه في أي مكان',
                'features.accessible.desc': 'قم بجولة في حرمنا الجامعي من راحة منزلك، في أي وقت',
                'features.detailed.title': 'معلومات مفصلة',
                'features.detailed.desc': 'احصل على تفاصيل شاملة حول كل مرفق وقسم',
                
                'stats.students': 'الطلاب',
                'stats.faculty': 'أعضاء هيئة التدريس',
                'stats.departments': 'الأقسام',
                'stats.accreditation': 'معتمد NAAC A++',
                
                'dept.title': 'استكشف أقسامنا',
                'dept.viewDetails': 'عرض التفاصيل',
                'dept.students': 'الطلاب',
                'dept.faculty': 'هيئة التدريس',
                
                'footer.copyright': '© 2024 كلية YM. جميع الحقوق محفوظة.',
                
                'common.loading': 'جار التحميل...',
                'common.search': 'بحث...',
                'common.readMore': 'اقرأ المزيد',
                'common.learnMore': 'تعلم المزيد',
            }
        };
    }

    // Create language selector
    createLanguageSelector() {
        const selector = document.createElement('div');
        selector.id = 'languageSelector';
        selector.className = 'language-selector';
        selector.innerHTML = `
            <button class="lang-selector-btn" id="langSelectorBtn" title="Select Language">
                <i class="fas fa-globe"></i>
                <span class="current-lang">${this.getLanguageName(this.currentLang)}</span>
            </button>
            <div class="lang-dropdown" id="langDropdown">
                <div class="lang-option" data-lang="en">
                    <span class="lang-flag">🇬🇧</span>
                    <span class="lang-name">English</span>
                </div>
                <div class="lang-option" data-lang="ne">
                    <span class="lang-flag">🇳🇵</span>
                    <span class="lang-name">नेपाली (Nepali)</span>
                </div>
                <div class="lang-option" data-lang="hi">
                    <span class="lang-flag">🇮🇳</span>
                    <span class="lang-name">हिन्दी (Hindi)</span>
                </div>
                <div class="lang-option" data-lang="mr">
                    <span class="lang-flag">🇮🇳</span>
                    <span class="lang-name">मराठी (Marathi)</span>
                </div>
                <div class="lang-option" data-lang="es">
                    <span class="lang-flag">🇪🇸</span>
                    <span class="lang-name">Español (Spanish)</span>
                </div>
                <div class="lang-option" data-lang="ar">
                    <span class="lang-flag">🇸🇦</span>
                    <span class="lang-name">العربية (Arabic)</span>
                </div>
            </div>
        `;
        document.body.appendChild(selector);

        // Event listeners
        const btn = document.getElementById('langSelectorBtn');
        const dropdown = document.getElementById('langDropdown');

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });

        document.addEventListener('click', () => {
            dropdown.classList.remove('show');
        });

        document.querySelectorAll('.lang-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const lang = e.currentTarget.getAttribute('data-lang');
                this.switchLanguage(lang);
                dropdown.classList.remove('show');
            });
        });

        this.updateActiveLanguage();
    }

    // Get language name
    getLanguageName(code) {
        const names = {
            en: 'EN',
            ne: 'NE',
            hi: 'HI',
            mr: 'MR',
            es: 'ES',
            ar: 'AR'
        };
        return names[code] || 'EN';
    }

    // Switch language
    switchLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('language', lang);
        this.applyLanguage(lang);
        this.updateActiveLanguage();
        
        // Update button text
        document.querySelector('.current-lang').textContent = this.getLanguageName(lang);
        
        // Show notification
        this.showNotification(`Language changed to ${this.getLanguageName(lang)}`);
        
        // Apply RTL for Arabic
        if (lang === 'ar') {
            document.body.setAttribute('dir', 'rtl');
        } else {
            document.body.setAttribute('dir', 'ltr');
        }
    }

    // Apply language with smooth transition
    applyLanguage(lang) {
        const translations = this.translations[lang] || this.translations.en;
        
        // Add fade effect
        document.body.style.opacity = '0.95';
        
        setTimeout(() => {
            // Translate all elements with data-translate attribute
            document.querySelectorAll('[data-translate]').forEach(element => {
                const key = element.getAttribute('data-translate');
                if (translations[key]) {
                    // Preserve HTML structure, only change text
                    if (element.childNodes.length === 1 && element.childNodes[0].nodeType === 3) {
                        element.textContent = translations[key];
                    } else {
                        // For elements with child nodes, update text nodes only
                        element.childNodes.forEach(node => {
                            if (node.nodeType === 3) {
                                node.textContent = translations[key];
                            }
                        });
                    }
                }
            });
            
            // Fade back in
            document.body.style.opacity = '1';
        }, 150);
    }

    // Update active language
    updateActiveLanguage() {
        document.querySelectorAll('.lang-option').forEach(option => {
            option.classList.remove('active');
            if (option.getAttribute('data-lang') === this.currentLang) {
                option.classList.add('active');
            }
        });
    }

    // Show notification
    showNotification(message) {
        const existing = document.querySelector('.lang-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'lang-notification';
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

    // Get translation
    t(key) {
        const translations = this.translations[this.currentLang] || this.translations.en;
        return translations[key] || key;
    }
}

// Initialize translator
const translator = new Translator();

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Translator;
}
