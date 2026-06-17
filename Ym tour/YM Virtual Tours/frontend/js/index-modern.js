// Modern Index Page JavaScript - Search, Navigation, Footer

// Search Data with hyperlinks
const searchData = [
    // Departments
    { title: 'Computer Science', description: 'B.Sc. Computer Science Program', category: 'Department', icon: 'laptop-code', url: 'dept-computer-science.html' },
    { title: 'Physics', description: 'B.Sc. Physics Program', category: 'Department', icon: 'atom', url: 'dept-physics.html' },
    { title: 'Chemistry', description: 'B.Sc. Chemistry Program', category: 'Department', icon: 'flask', url: 'dept-chemistry.html' },
    { title: 'Microbiology', description: 'B.Sc. Microbiology Program', category: 'Department', icon: 'microscope', url: 'dept-microbiology.html' },
    { title: 'Commerce', description: 'B.Com Commerce Program', category: 'Department', icon: 'chart-line', url: 'dept-commerce.html' },
    { title: 'Arts', description: 'B.A. Arts Program', category: 'Department', icon: 'palette', url: 'dept-arts.html' },
    
    // Pages
    { title: 'About Us', description: 'Learn about YM College history and mission', category: 'Page', icon: 'info-circle', url: 'about.html' },
    { title: 'Virtual Tour', description: 'Explore campus in 360° virtual reality', category: 'Page', icon: 'vr-cardboard', url: 'virtual-tour.html' },
    { title: 'Blogs', description: 'Read campus stories and E-Cell insights', category: 'Page', icon: 'blog', url: 'blogs.html' },
    { title: 'Student Voice', description: 'Student testimonials and experiences', category: 'Page', icon: 'users', url: 'student.html' },
    { title: 'Admissions', description: 'Apply for admission to YM College', category: 'Page', icon: 'graduation-cap', url: 'http://49.248.145.37:98/' },
    
    // Facilities
    { title: 'Library', description: 'Digital library with 50,000+ books', category: 'Facility', icon: 'book', url: 'index.html#highlights' },
    { title: 'Sports Complex', description: 'State-of-the-art sports facilities', category: 'Facility', icon: 'basketball-ball', url: 'index.html#highlights' },
    { title: 'Laboratories', description: 'Advanced research laboratories', category: 'Facility', icon: 'flask', url: 'index.html#highlights' },
    { title: 'Cafeteria', description: 'Hygienic dining and food services', category: 'Facility', icon: 'utensils', url: 'index.html#highlights' },
    { title: 'Wi-Fi Campus', description: 'Complete high-speed internet coverage', category: 'Facility', icon: 'wifi', url: 'index.html#highlights' },
    { title: 'Transport', description: 'Bus service across Pune', category: 'Facility', icon: 'bus', url: 'index.html#highlights' },
    { title: 'Placement Cell', description: 'Career guidance and campus drives', category: 'Facility', icon: 'briefcase', url: 'index.html#highlights' },
    
    // Keywords
    { title: 'Placements', description: 'Campus placement opportunities', category: 'Info', icon: 'handshake', url: 'index.html#highlights' },
    { title: 'Campus Tour', description: 'Take a virtual campus tour', category: 'Info', icon: 'map-marked-alt', url: 'virtual-tour.html' },
    { title: 'Faculty', description: 'Meet our experienced faculty', category: 'Info', icon: 'chalkboard-teacher', url: 'about.html' },
    { title: 'Research', description: 'Research opportunities and publications', category: 'Info', icon: 'microscope', url: 'blogs.html' },
    { title: 'Events', description: 'Campus events and cultural activities', category: 'Info', icon: 'calendar-alt', url: 'blogs.html' },
];

// Initialize search functionality
document.addEventListener('DOMContentLoaded', function() {
    initSearch();
    initBackToTop();
    initNewsletter();
    initSmoothScroll();
});

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('smartSearchInput');
    const searchClear = document.getElementById('searchClear');
    const searchResults = document.getElementById('searchResults');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (!searchInput) return;
    
    // Show/hide search results
    searchInput.addEventListener('focus', function() {
        searchResults.style.display = 'block';
        if (this.value.trim() === '') {
            showRecommendations();
        }
    });
    
    // Search on input
    searchInput.addEventListener('input', function() {
        const query = this.value.trim();
        
        if (query.length > 0) {
            searchClear.style.display = 'block';
            performSearch(query);
        } else {
            searchClear.style.display = 'none';
            showRecommendations();
        }
    });
    
    // Clear search
    searchClear.addEventListener('click', function() {
        searchInput.value = '';
        searchClear.style.display = 'none';
        showRecommendations();
        searchInput.focus();
    });
    
    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-wrapper')) {
            searchResults.style.display = 'none';
        }
    });
    
    // Handle recommendation chip clicks
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', function() {
            const searchTerm = this.getAttribute('data-search');
            searchInput.value = searchTerm;
            performSearch(searchTerm);
        });
    });
}

// Perform search
function performSearch(query) {
    const searchSuggestions = document.getElementById('searchSuggestions');
    const searchRecommendations = document.getElementById('searchRecommendations');
    
    // Filter search data
    const results = searchData.filter(item => {
        const searchText = `${item.title} ${item.description} ${item.category}`.toLowerCase();
        return searchText.includes(query.toLowerCase());
    });
    
    // Hide recommendations, show suggestions
    searchRecommendations.style.display = 'none';
    
    if (results.length > 0) {
        searchSuggestions.innerHTML = '';
        results.slice(0, 8).forEach(result => {
            const resultItem = createSearchResultItem(result);
            searchSuggestions.appendChild(resultItem);
        });
    } else {
        searchSuggestions.innerHTML = '<p style="padding: 1rem; color: #7f8c8d; text-align: center;">No results found. Try different keywords.</p>';
    }
}

// Create search result item
function createSearchResultItem(item) {
    const div = document.createElement('div');
    div.className = 'search-result-item';
    div.innerHTML = `
        <div class="search-result-icon">
            <i class="fas fa-${item.icon}"></i>
        </div>
        <div class="search-result-content">
            <h5>${item.title}</h5>
            <p>${item.description}</p>
        </div>
        <span class="search-result-badge">${item.category}</span>
    `;
    
    div.addEventListener('click', function() {
        window.location.href = item.url;
    });
    
    return div;
}

// Show recommendations
function showRecommendations() {
    const searchSuggestions = document.getElementById('searchSuggestions');
    const searchRecommendations = document.getElementById('searchRecommendations');
    
    searchSuggestions.innerHTML = '';
    searchRecommendations.style.display = 'block';
}

// Back to Top Button
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (!backToTop) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Newsletter Form
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        
        // Show success message
        const button = this.querySelector('button');
        const originalText = button.innerHTML;
        
        button.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
        button.style.background = '#27ae60';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
            this.reset();
        }, 3000);
        
        // Here you would typically send the email to your backend
        console.log('Newsletter subscription:', email);
    });
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.includes('#')) {
                e.preventDefault();
                const target = document.querySelector(href.split('#')[1] ? '#' + href.split('#')[1] : href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 50) {
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Search keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('smartSearchInput');
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    // Escape to close search
    if (e.key === 'Escape') {
        const searchResults = document.getElementById('searchResults');
        if (searchResults) {
            searchResults.style.display = 'none';
        }
    }
});

// Add loading animation to external links
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.addEventListener('click', function(e) {
        this.style.opacity = '0.7';
        setTimeout(() => {
            this.style.opacity = '1';
        }, 300);
    });
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe footer sections
document.querySelectorAll('.footer-col, .footer-newsletter, .footer-bottom').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});
