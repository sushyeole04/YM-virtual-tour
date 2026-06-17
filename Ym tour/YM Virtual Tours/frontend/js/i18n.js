// Multi-language Support (English, Hindi, Marathi)
const translations = {
    en: {
        // Navigation
        collegeName: "YM College",
        tagline: "Bharati Vidyapeeth",
        navHome: "Home",
        navDepartments: "Departments",
        nav360Tour: "360° Tour",
        navBlogs: "E-Cell Insights",
        navAchievements: "Achievements",
        navContact: "Contact",
        applyNow: "Apply Now",
        login: "Login",
        
        // Hero Section
        naacBadge: "NAAC A++ Accredited 2024",
        heroTitle: "Bharati Vidyapeeth (Deemed to be University)<br>Yashwantrao Mohite College",
        heroSubtitle: "Arts, Science & Commerce | Kothrud, Pune | Established 1978",
        heroDescription: "Experience our world-class campus through immersive 360° virtual tours",
        startTour: "Start Virtual Tour",
        applyAdmission: "Apply for Admission",
        principalMessage: "Principal's Message",
        
        // Stats
        yearsExcellence: "Years of Excellence",
        naacGrade: "NAAC Grade",
        departments: "Departments",
        placement: "Placement Support",
        
        // About Section
        aboutTitle: "About YM College",
        established: "Established 1978",
        aboutLead: "Bharati Vidyapeeth (Deemed to be University), Yashwantrao Mohite College of Arts, Science & Commerce is a constituent unit located in Kothrud, Pune, Maharashtra.",
        vision: "Vision",
        visionText: "To be recognized globally for academic excellence, innovation, and holistic student development.",
        mission: "Mission",
        missionText: "To nurture intellectual curiosity, ethical values, and leadership through education and research.",
        campusOverview: "Campus Overview 360° Video",
        
        // Principal's Message
        principalMessageTitle: "Message from the Principal",
        principalQuote: "Welcome to Yashwantrao Mohite College! We are committed to providing quality education and fostering an environment of innovation, research, and holistic development. Our NAAC A++ accreditation reflects our dedication to excellence.",
        
        // Achievements
        achievementsTitle: "Our Achievements",
        naacAccreditation: "NAAC A++ Accreditation",
        naacYear: "Achieved in 2024",
        topCollege: "Top College Recognition",
        topCollegeDesc: "Among Bharati Vidyapeeth University",
        studentAwards: "Student & Faculty Awards",
        studentAwardsDesc: "State and National levels",
        ecellActive: "Active E-Cell",
        ecellDesc: "IIT Bombay & NEC Challenge",
        researchPublications: "Research Publications",
        researchDesc: "UGC/AICTE Grants",
        placementAssistance: "100% Placement Assistance",
        placementDesc: "Skill Development Programs",
        
        // Departments
        departmentsTitle: "Explore Our Departments",
        departmentsSubtitle: "Interactive 360° virtual tours of each department",
        exploreDept: "Explore",
        deptCS: "Computer Science",
        deptCSDesc: "AI, ML, Software Development",
        deptArts: "Arts",
        deptArtsDesc: "Languages, History, Social Sciences",
        deptPhysics: "Physics",
        deptPhysicsDesc: "Lab Infrastructure, Research Projects",
        deptMicro: "Microbiology",
        deptMicroDesc: "Modern Lab Setup, Research",
        deptCommerce: "Commerce",
        deptCommerceDesc: "Finance, Business, Entrepreneurship",
        deptChemistry: "Chemistry",
        deptChemistryDesc: "Lab Experiments, Faculty Profiles",
        
        // E-Cell Blogs
        ecellBlogsTitle: "Insights from E-Cell",
        ecellBlogsSubtitle: "Business Strategy, Growth, and Innovation",
        
        // Alumni
        alumniTitle: "Notable Alumni",
        
        // Clubs
        clubsTitle: "Student Clubs & Activities",
        
        // CTA
        ctaTitle: "Ready to Join YM College?",
        ctaSubtitle: "Start your journey towards academic excellence today",
        takeTour: "Take Virtual Tour",
        
        // Footer
        footerAbout: "About YM College",
        footerAboutText: "Bharati Vidyapeeth (Deemed to be University), Yashwantrao Mohite College - NAAC A++ Accredited",
        footerQuickLinks: "Quick Links",
        footerContact: "Contact"
    },
    
    hi: {
        // Navigation
        collegeName: "वाईएम कॉलेज",
        tagline: "भारती विद्यापीठ",
        navHome: "होम",
        navDepartments: "विभाग",
        nav360Tour: "360° टूर",
        navBlogs: "ई-सेल इनसाइट्स",
        navAchievements: "उपलब्धियां",
        navContact: "संपर्क",
        applyNow: "अभी आवेदन करें",
        login: "लॉगिन",
        
        // Hero Section
        naacBadge: "NAAC A++ मान्यता प्राप्त 2024",
        heroTitle: "भारती विद्यापीठ (डीम्ड टू बी यूनिवर्सिटी)<br>यशवंतराव मोहिते कॉलेज",
        heroSubtitle: "कला, विज्ञान और वाणिज्य | कोथरूड, पुणे | स्थापित 1978",
        heroDescription: "हमारे विश्व स्तरीय कैंपस को इमर्सिव 360° वर्चुअल टूर के माध्यम से अनुभव करें",
        startTour: "वर्चुअल टूर शुरू करें",
        applyAdmission: "प्रवेश के लिए आवेदन करें",
        principalMessage: "प्राचार्य का संदेश",
        
        // Stats
        yearsExcellence: "उत्कृष्टता के वर्ष",
        naacGrade: "NAAC ग्रेड",
        departments: "विभाग",
        placement: "प्लेसमेंट सपोर्ट",
        
        // About Section
        aboutTitle: "वाईएम कॉलेज के बारे में",
        established: "स्थापित 1978",
        aboutLead: "भारती विद्यापीठ (डीम्ड टू बी यूनिवर्सिटी), यशवंतराव मोहिते कॉलेज ऑफ आर्ट्स, साइंस एंड कॉमर्स कोथरूड, पुणे, महाराष्ट्र में स्थित एक घटक इकाई है।",
        vision: "दृष्टि",
        visionText: "शैक्षणिक उत्कृष्टता, नवाचार और समग्र छात्र विकास के लिए विश्व स्तर पर मान्यता प्राप्त करना।",
        mission: "मिशन",
        missionText: "शिक्षा और अनुसंधान के माध्यम से बौद्धिक जिज्ञासा, नैतिक मूल्यों और नेतृत्व का पोषण करना।",
        campusOverview: "कैंपस अवलोकन 360° वीडियो",
        
        // Principal's Message
        principalMessageTitle: "प्राचार्य का संदेश",
        principalQuote: "यशवंतराव मोहिते कॉलेज में आपका स्वागत है! हम गुणवत्तापूर्ण शिक्षा प्रदान करने और नवाचार, अनुसंधान और समग्र विकास के वातावरण को बढ़ावा देने के लिए प्रतिबद्ध हैं।",
        
        // Achievements
        achievementsTitle: "हमारी उपलब्धियां",
        naacAccreditation: "NAAC A++ मान्यता",
        naacYear: "2024 में प्राप्त",
        topCollege: "शीर्ष कॉलेज मान्यता",
        topCollegeDesc: "भारती विद्यापीठ विश्वविद्यालय में",
        studentAwards: "छात्र और संकाय पुरस्कार",
        studentAwardsDesc: "राज्य और राष्ट्रीय स्तर",
        ecellActive: "सक्रिय ई-सेल",
        ecellDesc: "IIT बॉम्बे और NEC चैलेंज",
        researchPublications: "शोध प्रकाशन",
        researchDesc: "UGC/AICTE अनुदान",
        placementAssistance: "100% प्लेसमेंट सहायता",
        placementDesc: "कौशल विकास कार्यक्रम",
        
        // Departments
        departmentsTitle: "हमारे विभागों का अन्वेषण करें",
        departmentsSubtitle: "प्रत्येक विभाग के इंटरैक्टिव 360° वर्चुअल टूर",
        exploreDept: "अन्वेषण करें",
        deptCS: "कंप्यूटर विज्ञान",
        deptCSDesc: "AI, ML, सॉफ्टवेयर डेवलपमेंट",
        deptArts: "कला",
        deptArtsDesc: "भाषाएं, इतिहास, सामाजिक विज्ञान",
        deptPhysics: "भौतिकी",
        deptPhysicsDesc: "प्रयोगशाला अवसंरचना, अनुसंधान परियोजनाएं",
        deptMicro: "माइक्रोबायोलॉजी",
        deptMicroDesc: "आधुनिक प्रयोगशाला सेटअप, अनुसंधान",
        deptCommerce: "वाणिज्य",
        deptCommerceDesc: "वित्त, व्यवसाय, उद्यमिता",
        deptChemistry: "रसायन विज्ञान",
        deptChemistryDesc: "प्रयोगशाला प्रयोग, संकाय प्रोफाइल",
        
        // E-Cell Blogs
        ecellBlogsTitle: "ई-सेल से अंतर्दृष्टि",
        ecellBlogsSubtitle: "व्यापार रणनीति, विकास और नवाचार",
        
        // Alumni
        alumniTitle: "उल्लेखनीय पूर्व छात्र",
        
        // Clubs
        clubsTitle: "छात्र क्लब और गतिविधियां",
        
        // CTA
        ctaTitle: "वाईएम कॉलेज में शामिल होने के लिए तैयार हैं?",
        ctaSubtitle: "आज ही शैक्षणिक उत्कृष्टता की ओर अपनी यात्रा शुरू करें",
        takeTour: "वर्चुअल टूर लें",
        
        // Footer
        footerAbout: "वाईएम कॉलेज के बारे में",
        footerAboutText: "भारती विद्यापीठ (डीम्ड टू बी यूनिवर्सिटी), यशवंतराव मोहिते कॉलेज - NAAC A++ मान्यता प्राप्त",
        footerQuickLinks: "त्वरित लिंक",
        footerContact: "संपर्क"
    },
    
    mr: {
        // Navigation
        collegeName: "वायएम कॉलेज",
        tagline: "भारती विद्यापीठ",
        navHome: "मुख्यपृष्ठ",
        navDepartments: "विभाग",
        nav360Tour: "360° टूर",
        navBlogs: "ई-सेल इनसाइट्स",
        navAchievements: "उपलब्धी",
        navContact: "संपर्क",
        applyNow: "आता अर्ज करा",
        login: "लॉगिन",
        
        // Hero Section
        naacBadge: "NAAC A++ मान्यताप्राप्त 2024",
        heroTitle: "भारती विद्यापीठ (डीम्ड टू बी युनिव्हर्सिटी)<br>यशवंतराव मोहिते कॉलेज",
        heroSubtitle: "कला, विज्ञान आणि वाणिज्य | कोथरूड, पुणे | स्थापना 1978",
        heroDescription: "आमच्या जागतिक दर्जाच्या कॅम्पसचा अनुभव इमर्सिव्ह 360° व्हर्च्युअल टूरद्वारे घ्या",
        startTour: "व्हर्च्युअल टूर सुरू करा",
        applyAdmission: "प्रवेशासाठी अर्ज करा",
        principalMessage: "प्राचार्यांचा संदेश",
        
        // Stats
        yearsExcellence: "उत्कृष्टतेची वर्षे",
        naacGrade: "NAAC ग्रेड",
        departments: "विभाग",
        placement: "प्लेसमेंट सपोर्ट",
        
        // About Section
        aboutTitle: "वायएम कॉलेजबद्दल",
        established: "स्थापना 1978",
        aboutLead: "भारती विद्यापीठ (डीम्ड टू बी युनिव्हर्सिटी), यशवंतराव मोहिते कॉलेज ऑफ आर्ट्स, सायन्स अँड कॉमर्स कोथरूड, पुणे, महाराष्ट्र येथे स्थित एक घटक युनिट आहे।",
        vision: "दृष्टी",
        visionText: "शैक्षणिक उत्कृष्टता, नवकल्पना आणि सर्वांगीण विद्यार्थी विकासासाठी जागतिक स्तरावर ओळखले जाणे.",
        mission: "ध्येय",
        missionText: "शिक्षण आणि संशोधनाद्वारे बौद्धिक जिज्ञासा, नैतिक मूल्ये आणि नेतृत्व वाढवणे.",
        campusOverview: "कॅम्पस विहंगावलोकन 360° व्हिडिओ",
        
        // Principal's Message
        principalMessageTitle: "प्राचार्यांचा संदेश",
        principalQuote: "यशवंतराव मोहिते कॉलेजमध्ये आपले स्वागत आहे! आम्ही दर्जेदार शिक्षण प्रदान करण्यासाठी आणि नवकल्पना, संशोधन आणि सर्वांगीण विकासाचे वातावरण निर्माण करण्यासाठी वचनबद्ध आहोत.",
        
        // Achievements
        achievementsTitle: "आमच्या उपलब्धी",
        naacAccreditation: "NAAC A++ मान्यता",
        naacYear: "2024 मध्ये प्राप्त",
        topCollege: "शीर्ष कॉलेज मान्यता",
        topCollegeDesc: "भारती विद्यापीठ विद्यापीठात",
        studentAwards: "विद्यार्थी आणि शिक्षक पुरस्कार",
        studentAwardsDesc: "राज्य आणि राष्ट्रीय स्तरावर",
        ecellActive: "सक्रिय ई-सेल",
        ecellDesc: "IIT बॉम्बे आणि NEC चॅलेंज",
        researchPublications: "संशोधन प्रकाशने",
        researchDesc: "UGC/AICTE अनुदान",
        placementAssistance: "100% प्लेसमेंट सहाय्य",
        placementDesc: "कौशल्य विकास कार्यक्रम",
        
        // Departments
        departmentsTitle: "आमचे विभाग एक्सप्लोर करा",
        departmentsSubtitle: "प्रत्येक विभागाचे इंटरॅक्टिव्ह 360° व्हर्च्युअल टूर",
        exploreDept: "एक्सप्लोर करा",
        deptCS: "संगणक विज्ञान",
        deptCSDesc: "AI, ML, सॉफ्टवेअर डेव्हलपमेंट",
        deptArts: "कला",
        deptArtsDesc: "भाषा, इतिहास, सामाजिक विज्ञान",
        deptPhysics: "भौतिकशास्त्र",
        deptPhysicsDesc: "प्रयोगशाळा पायाभूत सुविधा, संशोधन प्रकल्प",
        deptMicro: "सूक्ष्मजीवशास्त्र",
        deptMicroDesc: "आधुनिक प्रयोगशाळा सेटअप, संशोधन",
        deptCommerce: "वाणिज्य",
        deptCommerceDesc: "वित्त, व्यवसाय, उद्योजकता",
        deptChemistry: "रसायनशास्त्र",
        deptChemistryDesc: "प्रयोगशाळा प्रयोग, शिक्षक प्रोफाइल",
        
        // E-Cell Blogs
        ecellBlogsTitle: "ई-सेलकडून अंतर्दृष्टी",
        ecellBlogsSubtitle: "व्यवसाय धोरण, वाढ आणि नवकल्पना",
        
        // Alumni
        alumniTitle: "उल्लेखनीय माजी विद्यार्थी",
        
        // Clubs
        clubsTitle: "विद्यार्थी क्लब आणि उपक्रम",
        
        // CTA
        ctaTitle: "वायएम कॉलेजमध्ये सामील होण्यास तयार आहात?",
        ctaSubtitle: "आज शैक्षणिक उत्कृष्टतेच्या दिशेने तुमचा प्रवास सुरू करा",
        takeTour: "व्हर्च्युअल टूर घ्या",
        
        // Footer
        footerAbout: "वायएम कॉलेजबद्दल",
        footerAboutText: "भारती विद्यापीठ (डीम्ड टू बी युनिव्हर्सिटी), यशवंतराव मोहिते कॉलेज - NAAC A++ मान्यताप्राप्त",
        footerQuickLinks: "द्रुत दुवे",
        footerContact: "संपर्क"
    }
};

// Initialize i18n
let currentLang = localStorage.getItem('language') || detectBrowserLanguage();

function detectBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    if (browserLang.startsWith('hi')) return 'hi';
    if (browserLang.startsWith('mr')) return 'mr';
    return 'en';
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    updatePageContent();
    updateLanguageButtons();
}

function updatePageContent() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            element.innerHTML = translations[currentLang][key];
        }
    });
}

function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set initial language
    updatePageContent();
    updateLanguageButtons();
    
    // Add language button listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
});

// Export for use in other scripts
window.i18n = {
    setLanguage,
    getCurrentLanguage: () => currentLang,
    translate: (key) => translations[currentLang][key] || key
};
