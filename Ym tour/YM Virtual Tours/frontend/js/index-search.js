// Enhanced Search Functionality for Index Page

// Comprehensive Search Data with hyperlinks
const searchData = [
    // Departments
    { title: 'Computer Science', description: 'B.Sc. Computer Science - AI, ML, Web Development', category: 'Department', icon: 'laptop-code', url: 'dept-computer-science.html', keywords: ['cs', 'it', 'programming', 'coding', 'software'] },
    { title: 'Physics', description: 'B.Sc. Physics - Research & Innovation', category: 'Department', icon: 'atom', url: 'dept-physics.html', keywords: ['science', 'quantum', 'mechanics'] },
    { title: 'Chemistry', description: 'B.Sc. Chemistry - Organic & Inorganic', category: 'Department', icon: 'flask', url: 'dept-chemistry.html', keywords: ['science', 'lab', 'chemical'] },
    { title: 'Microbiology', description: 'B.Sc. Microbiology - Research Labs', category: 'Department', icon: 'microscope', url: 'dept-microbiology.html', keywords: ['biology', 'science', 'research'] },
    { title: 'Commerce', description: 'B.Com Commerce - Accounting & Finance', category: 'Department', icon: 'chart-line', url: 'dept-commerce.html', keywords: ['business', 'accounting', 'finance'] },
    { title: 'Arts', description: 'B.A. Arts - Literature & Humanities', category: 'Department', icon: 'palette', url: 'dept-arts.html', keywords: ['literature', 'humanities', 'culture'] },
    
    // Pages
    { title: 'About Us', description: 'Learn about YM College history and mission', category: 'Page', icon: 'info-circle', url: 'about.html', keywords: ['info', 'college', 'history'] },
    { title: 'Virtual Tour', description: 'Explore campus in 360° virtual reality', category: 'Page', icon: 'vr-cardboard', url: 'virtual-tour.html', keywords: ['tour', '360', 'campus', 'explore'] },
    { title: 'Blogs', description: 'Campus stories and E-Cell insights', category: 'Page', icon: 'blog', url: 'blogs.html', keywords: ['stories', 'articles', 'news'] },
    { title: 'Student Voice', description: 'Student testimonials and experiences', category: 'Page', icon: 'users', url: 'student.html', keywords: ['testimonials', 'reviews', 'feedback'] },
    { title: 'Admissions', description: 'Apply for admission to YM College', category: 'Page', icon: 'graduation-cap', url: 'http://49.248.145.37:98/', keywords: ['apply', 'admission', 'enroll', 'join'] },
    
    // Facilities
    { title: 'Library', description: 'Digital library with 50,000+ books', category: 'Facility', icon: 'book', url: 'index.html#highlights', keywords: ['books', 'study', 'reading'] },
    { title: 'Sports Complex', description: 'Cricket, Basketball, Gym facilities', category: 'Facility', icon: 'basketball-ball', url: 'index.html#highlights', keywords: ['sports', 'gym', 'fitness', 'cricket'] },
    { title: 'Laboratories', description: 'Advanced research laboratories', category: 'Facility', icon: 'flask', url: 'index.html#highlights', keywords: ['lab', 'research', 'equipment'] },
    { title: 'Cafeteria', description: 'Hygienic dining and food services', category: 'Facility', icon: 'utensils', url: 'index.html#highlights', keywords: ['food', 'canteen', 'dining'] },
    { title: 'Wi-Fi Campus', description: 'High-speed internet coverage', category: 'Facility', icon: 'wifi', url: 'index.html#highlights', keywords: ['internet', 'wifi', 'network'] },
    { title: 'Transport', description: 'Bus service across Pune', category: 'Facility', icon: 'bus', url: 'index.html#highlights', keywords: ['bus', 'travel', 'transport'] },
    { title: 'Placement Cell', description: 'Career guidance and campus drives', category: 'Facility', icon: 'briefcase', url: 'index.html#highlights', keywords: ['jobs', 'career', 'placement', 'recruitment'] },
    
    // Popular Searches
    { title: 'Placements', description: 'Campus placement opportunities & statistics', category: 'Info', icon: 'handshake', url: 'index.html#highlights', keywords: ['jobs', 'career', 'companies'] },
    { title: 'Campus Tour', description: 'Take a virtual campus tour', category: 'Info', icon: 'map-marked-alt', url: 'virtual-tour.html', keywords: ['tour', 'visit', 'explore'] },
    { title: 'Faculty', description: 'Meet our experienced faculty members', category: 'Info', icon: 'chalkboard-teacher', url: 'about.html', keywords: ['teachers', 'professors', 'staff'] },
    { title: 'Research', description: 'Research opportunities and publications', category: 'Info', icon: 'microscope', url: 'blogs.html', keywords: ['research', 'papers', 'projects'] },
    { title: 'Events', description: 'Campus events and cultural activities', category: 'Info', icon: 'calendar-alt', url: 'blogs.html', keywords: ['events', 'fest', 'cultural', 'activities'] },
    { title: 'Hostel', description: 'On-campus accommodation facilities', category: 'Facility', icon: 'building', url: 'index.html#highlights', keywords: ['accommodation', 'hostel', 'residence'] },
    { title: 'Scholarships', description: 'Merit and need-based scholarships', category: 'Info', icon: 'award', url: 'about.html', keywords: ['scholarship', 'financial aid', 'fees'] },
];

// Most Searched Items (Default Display)
const mostSearched = [
    'Computer Science',
    'Admissions',
    'Virtual Tour',
    'Placements',
    'Library',
    'Sports'
];

// Initialize search functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Search script loaded!');
    initEnhancedSearch();
    initBackToTop();
    initNewsletter();
    initSmoothScroll();
    
    // Small delay to ensure DOM is ready
    setTimeout(() => {
        showDefaultSearches();
    }, 100);
});

// Enhanced Search Functionality
function initEnhancedSearch() {
    const searchInput = document.getElementById('smartSearchInput');
    const searchClear = document.getElementById('searchClear');
    const searchResults = document.getElementById('searchResults');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    console.log('Search elements:', {
        input: !!searchInput,
        clear: !!searchClear,
        results: !!searchResults,
        suggestions: !!searchSuggestions
    });
    
    if (!searchInput) {
        console.error('Search input not found!');
        return;
    }
    
    // Show results on focus
    searchInput.addEventListener('focus', function() {
        searchResults.style.display = 'block';
        if (this.value.trim() === '') {
            showDefaultSearches();
        }
    });
    
    // Search on input with debouncing
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        if (query.length > 0) {
            searchClear.style.display = 'block';
            searchTimeout = setTimeout(() => {
                performSearch(query);
            }, 300); // Debounce 300ms
        } else {
            searchClear.style.display = 'none';
            showDefaultSearches();
        }
    });
    
    // Clear search
    searchClear.addEventListener('click', function() {
        searchInput.value = '';
        searchClear.style.display = 'none';
        showDefaultSearches();
        searchInput.focus();
    });
    
    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.navbar-search')) {
            searchResults.style.display = 'none';
        }
    });
    
    // Handle recommendation chip clicks
    document.addEventListener('click', function(e) {
        if (e.target.closest('.chip')) {
            const chip = e.target.closest('.chip');
            const searchTerm = chip.getAttribute('data-search');
            searchInput.value = searchTerm;
            performSearch(searchTerm);
        }
    });
    
    // Keyboard navigation
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            searchResults.style.display = 'none';
            this.blur();
        }
    });
}

// Show default/most searched items
function showDefaultSearches() {
    const searchSuggestions = document.getElementById('searchSuggestions');
    const searchRecommendations = document.getElementById('searchRecommendations');
    
    console.log('showDefaultSearches called', {
        suggestions: !!searchSuggestions,
        recommendations: !!searchRecommendations
    });
    
    if (!searchSuggestions) {
        console.error('searchSuggestions element not found!');
        return;
    }
    
    // Show popular items
    searchSuggestions.innerHTML = '<h4><i class="fas fa-fire"></i> Most Searched</h4>';
    
    const popularItems = searchData.filter(item => 
        mostSearched.includes(item.title)
    );
    
    popularItems.forEach(item => {
        const resultItem = createSearchResultItem(item);
        searchSuggestions.appendChild(resultItem);
    });
    
    // Show recommendations
    searchRecommendations.style.display = 'block';
}

// Perform search with enhanced matching
function performSearch(query) {
    const searchSuggestions = document.getElementById('searchSuggestions');
    const searchRecommendations = document.getElementById('searchRecommendations');
    
    if (!searchSuggestions) return;
    
    const queryLower = query.toLowerCase();
    
    // Enhanced search: match title, description, category, and keywords
    const results = searchData.filter(item => {
        const titleMatch = item.title.toLowerCase().includes(queryLower);
        const descMatch = item.description.toLowerCase().includes(queryLower);
        const categoryMatch = item.category.toLowerCase().includes(queryLower);
        const keywordMatch = item.keywords && item.keywords.some(kw => 
            kw.toLowerCase().includes(queryLower)
        );
        
        return titleMatch || descMatch || categoryMatch || keywordMatch;
    });
    
    // Sort results by relevance
    results.sort((a, b) => {
        const aTitle = a.title.toLowerCase().startsWith(queryLower) ? 2 : 
                      a.title.toLowerCase().includes(queryLower) ? 1 : 0;
        const bTitle = b.title.toLowerCase().startsWith(queryLower) ? 2 : 
                      b.title.toLowerCase().includes(queryLower) ? 1 : 0;
        return bTitle - aTitle;
    });
    
    // Hide recommendations, show results
    searchRecommendations.style.display = 'none';
    
    if (results.length > 0) {
        searchSuggestions.innerHTML = `<h4><i class="fas fa-search"></i> Found ${results.length} result${results.length > 1 ? 's' : ''}</h4>`;
        
        results.slice(0, 8).forEach(result => {
            const resultItem = createSearchResultItem(result, query);
            searchSuggestions.appendChild(resultItem);
        });
    } else {
        searchSuggestions.innerHTML = `
            <div style="padding: 2rem; text-align: center;">
                <i class="fas fa-search" style="font-size: 3rem; color: #bdc3c7; margin-bottom: 1rem;"></i>
                <p style="color: #7f8c8d; margin: 0;">No results found for "<strong>${query}</strong>"</p>
                <p style="color: #95a5a6; font-size: 0.9rem; margin-top: 0.5rem;">Try searching for departments, facilities, or pages</p>
            </div>
        `;
    }
}

// Create search result item with highlighting
function createSearchResultItem(item, query = '') {
    const div = document.createElement('div');
    div.className = 'search-result-item';
    
    // Highlight matching text
    let title = item.title;
    if (query) {
        const regex = new RegExp(`(${query})`, 'gi');
        title = item.title.replace(regex, '<mark style="background: #fff3cd; padding: 0 2px; border-radius: 2px;">$1</mark>');
    }
    
    div.innerHTML = `
        <div class="search-result-icon">
            <i class="fas fa-${item.icon}"></i>
        </div>
        <div class="search-result-content">
            <h5>${title}</h5>
            <p>${item.description}</p>
        </div>
        <span class="search-result-badge">${item.category}</span>
    `;
    
    div.addEventListener('click', function() {
        // Track search (optional analytics)
        console.log('Search clicked:', item.title);
        
        // Navigate to URL
        if (item.url.startsWith('http')) {
            window.open(item.url, '_blank');
        } else {
            window.location.href = item.url;
        }
    });
    
    return div;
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
        const button = this.querySelector('button');
        const originalText = button.innerHTML;
        
        // Show success
        button.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
        button.style.background = '#27ae60';
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
            button.disabled = false;
            this.reset();
        }, 3000);
        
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
                const targetId = href.split('#')[1];
                const target = document.getElementById(targetId);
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
    if (navbar) {
        if (window.pageYOffset > 50) {
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.08)';
        }
    }
});

// Global keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('smartSearchInput');
        if (searchInput) {
            searchInput.focus();
            searchInput.select();
        }
    }
});

// Add search analytics (optional)
function trackSearch(query, resultCount) {
    console.log('Search Analytics:', {
        query: query,
        results: resultCount,
        timestamp: new Date().toISOString()
    });
}
