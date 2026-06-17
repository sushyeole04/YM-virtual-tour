/**
 * Smart Search System
 * YM College Virtual Tour
 */

class SmartSearch {
    constructor() {
        this.searchData = {
            tours: [
                { id: 1, title: 'Library Tour', category: 'facilities', keywords: ['books', 'study', 'reading', 'library'], url: 'virtual-tour.html?location=library' },
                { id: 2, title: 'Computer Lab', category: 'labs', keywords: ['computer', 'programming', 'coding', 'lab'], url: 'virtual-tour.html?location=computer-lab' },
                { id: 3, title: 'Physics Lab', category: 'labs', keywords: ['physics', 'science', 'experiment', 'lab'], url: 'virtual-tour.html?location=physics-lab' },
                { id: 4, title: 'Chemistry Lab', category: 'labs', keywords: ['chemistry', 'science', 'experiment', 'lab'], url: 'virtual-tour.html?location=chemistry-lab' },
                { id: 5, title: 'Sports Complex', category: 'facilities', keywords: ['sports', 'gym', 'fitness', 'playground'], url: 'virtual-tour.html?location=sports' },
                { id: 6, title: 'Auditorium', category: 'facilities', keywords: ['auditorium', 'events', 'stage', 'hall'], url: 'virtual-tour.html?location=auditorium' },
                { id: 7, title: 'Cafeteria', category: 'facilities', keywords: ['food', 'cafeteria', 'canteen', 'dining'], url: 'virtual-tour.html?location=cafeteria' },
                { id: 8, title: 'Hostel', category: 'facilities', keywords: ['hostel', 'accommodation', 'rooms', 'residence'], url: 'virtual-tour.html?location=hostel' }
            ],
            blogs: [],
            pages: [
                { id: 'about', title: 'About Us', category: 'info', keywords: ['about', 'college', 'information'], url: 'about.html' },
                { id: 'admission', title: 'Admissions', category: 'info', keywords: ['admission', 'apply', 'enroll'], url: 'http://49.248.145.37:98/' },
                { id: 'contact', title: 'Contact Us', category: 'info', keywords: ['contact', 'email', 'phone'], url: 'index.html#contact' },
                { id: 'blogs', title: 'Blogs', category: 'content', keywords: ['blog', 'articles', 'posts'], url: 'blogs.html' }
            ]
        };
        
        this.recentSearches = this.getRecentSearches();
        this.popularSearches = ['Library', 'Computer Lab', 'Admissions', 'Sports Complex'];
        this.init();
    }

    init() {
        // Load blogs from localStorage if available
        this.loadBlogs();
    }

    // Load blogs
    loadBlogs() {
        // In production, fetch from backend
        // For now, use sample data
        this.searchData.blogs = [
            { id: 'blog1', title: 'My Experience at YM College', category: 'experience', keywords: ['experience', 'student', 'campus'], url: 'blog-detail.html?id=blog1' },
            { id: 'blog2', title: 'Virtual Tour Guide', category: 'guide', keywords: ['virtual', 'tour', 'guide', 'help'], url: 'blog-detail.html?id=blog2' },
            { id: 'blog3', title: 'Library Facilities', category: 'facilities', keywords: ['library', 'books', 'study'], url: 'blog-detail.html?id=blog3' }
        ];
    }

    // Search function
    search(query, filters = {}) {
        if (!query || query.trim().length < 2) {
            return [];
        }

        query = query.toLowerCase().trim();
        let results = [];

        // Search in all categories
        const categories = ['tours', 'blogs', 'pages'];
        
        categories.forEach(category => {
            if (filters.category && filters.category !== category) return;

            this.searchData[category].forEach(item => {
                let score = 0;

                // Title match (highest priority)
                if (item.title.toLowerCase().includes(query)) {
                    score += 10;
                }

                // Keyword match
                if (item.keywords) {
                    item.keywords.forEach(keyword => {
                        if (keyword.toLowerCase().includes(query)) {
                            score += 5;
                        }
                    });
                }

                // Category match
                if (item.category && item.category.toLowerCase().includes(query)) {
                    score += 3;
                }

                if (score > 0) {
                    results.push({
                        ...item,
                        type: category,
                        score: score
                    });
                }
            });
        });

        // Sort by score
        results.sort((a, b) => b.score - a.score);

        // Save to recent searches
        this.saveRecentSearch(query);

        return results;
    }

    // Get suggestions
    getSuggestions(query) {
        if (!query || query.length < 2) {
            return [];
        }

        query = query.toLowerCase();
        const suggestions = new Set();

        // Get suggestions from all data
        Object.values(this.searchData).flat().forEach(item => {
            if (item.title.toLowerCase().includes(query)) {
                suggestions.add(item.title);
            }
            if (item.keywords) {
                item.keywords.forEach(keyword => {
                    if (keyword.toLowerCase().includes(query)) {
                        suggestions.add(keyword);
                    }
                });
            }
        });

        return Array.from(suggestions).slice(0, 5);
    }

    // Save recent search
    saveRecentSearch(query) {
        let recent = this.getRecentSearches();
        
        // Remove if already exists
        recent = recent.filter(q => q !== query);
        
        // Add to beginning
        recent.unshift(query);
        
        // Keep only last 10
        recent = recent.slice(0, 10);
        
        localStorage.setItem('recent_searches', JSON.stringify(recent));
        this.recentSearches = recent;
    }

    // Get recent searches
    getRecentSearches() {
        const recent = localStorage.getItem('recent_searches');
        return recent ? JSON.parse(recent) : [];
    }

    // Clear recent searches
    clearRecentSearches() {
        localStorage.removeItem('recent_searches');
        this.recentSearches = [];
    }

    // Render search UI
    renderSearchBar(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
            <div class="search-container">
                <div class="search-input-wrapper">
                    <i class="fas fa-search search-icon"></i>
                    <input 
                        type="text" 
                        class="search-input" 
                        id="searchInput"
                        placeholder="Search tours, blogs, pages..."
                        autocomplete="off"
                    >
                    <button class="search-clear" id="searchClear" style="display: none;">
                        <i class="fas fa-times"></i>
                    </button>
                    <button class="search-voice" id="searchVoice" title="Voice Search">
                        <i class="fas fa-microphone"></i>
                    </button>
                </div>

                <div class="search-suggestions" id="searchSuggestions" style="display: none;"></div>
                <div class="search-results" id="searchResults" style="display: none;"></div>
            </div>
        `;

        this.attachEventListeners();
    }

    // Attach event listeners
    attachEventListeners() {
        const input = document.getElementById('searchInput');
        const clear = document.getElementById('searchClear');
        const voice = document.getElementById('searchVoice');
        const suggestions = document.getElementById('searchSuggestions');
        const results = document.getElementById('searchResults');

        if (!input) return;

        // Input event
        input.addEventListener('input', (e) => {
            const query = e.target.value;
            
            // Show/hide clear button
            clear.style.display = query ? 'block' : 'none';

            if (query.length >= 2) {
                this.showSuggestions(query);
            } else {
                suggestions.style.display = 'none';
                results.style.display = 'none';
            }
        });

        // Focus event
        input.addEventListener('focus', () => {
            if (input.value.length >= 2) {
                this.showSuggestions(input.value);
            } else {
                this.showDefaultSuggestions();
            }
        });

        // Clear button
        if (clear) {
            clear.addEventListener('click', () => {
                input.value = '';
                clear.style.display = 'none';
                suggestions.style.display = 'none';
                results.style.display = 'none';
                input.focus();
            });
        }

        // Voice search
        if (voice) {
            voice.addEventListener('click', () => {
                this.startVoiceSearch();
            });
        }

        // Click outside to close
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                suggestions.style.display = 'none';
                results.style.display = 'none';
            }
        });

        // Enter key
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch(input.value);
            }
        });
    }

    // Show suggestions
    showSuggestions(query) {
        const suggestions = this.getSuggestions(query);
        const container = document.getElementById('searchSuggestions');
        
        if (suggestions.length === 0) {
            container.style.display = 'none';
            return;
        }

        container.innerHTML = `
            <div class="suggestions-list">
                ${suggestions.map(suggestion => `
                    <div class="suggestion-item" onclick="smartSearch.performSearch('${suggestion}')">
                        <i class="fas fa-search"></i>
                        <span>${suggestion}</span>
                    </div>
                `).join('')}
            </div>
        `;
        container.style.display = 'block';
    }

    // Show default suggestions
    showDefaultSuggestions() {
        const container = document.getElementById('searchSuggestions');
        
        container.innerHTML = `
            <div class="suggestions-section">
                ${this.recentSearches.length > 0 ? `
                    <div class="suggestions-header">
                        <span>Recent Searches</span>
                        <button onclick="smartSearch.clearRecentSearches(); smartSearch.showDefaultSuggestions();">Clear</button>
                    </div>
                    <div class="suggestions-list">
                        ${this.recentSearches.slice(0, 5).map(search => `
                            <div class="suggestion-item" onclick="smartSearch.performSearch('${search}')">
                                <i class="fas fa-history"></i>
                                <span>${search}</span>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                <div class="suggestions-header">
                    <span>Popular Searches</span>
                </div>
                <div class="suggestions-list">
                    ${this.popularSearches.map(search => `
                        <div class="suggestion-item" onclick="smartSearch.performSearch('${search}')">
                            <i class="fas fa-fire"></i>
                            <span>${search}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        container.style.display = 'block';
    }

    // Perform search
    performSearch(query) {
        const input = document.getElementById('searchInput');
        if (input) input.value = query;

        const results = this.search(query);
        this.showResults(results, query);
    }

    // Show results
    showResults(results, query) {
        const container = document.getElementById('searchResults');
        const suggestions = document.getElementById('searchSuggestions');
        
        suggestions.style.display = 'none';

        if (results.length === 0) {
            container.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h3>No results found</h3>
                    <p>Try different keywords or check spelling</p>
                </div>
            `;
            container.style.display = 'block';
            return;
        }

        container.innerHTML = `
            <div class="results-header">
                <span>Found ${results.length} results for "${query}"</span>
            </div>
            <div class="results-list">
                ${results.map(result => `
                    <a href="${result.url}" class="result-item">
                        <div class="result-icon">
                            <i class="fas fa-${this.getIcon(result.type)}"></i>
                        </div>
                        <div class="result-content">
                            <h4>${result.title}</h4>
                            <p class="result-type">${result.type} • ${result.category}</p>
                        </div>
                        <i class="fas fa-arrow-right result-arrow"></i>
                    </a>
                `).join('')}
            </div>
        `;
        container.style.display = 'block';
    }

    // Get icon for type
    getIcon(type) {
        const icons = {
            tours: 'map-marked-alt',
            blogs: 'blog',
            pages: 'file-alt'
        };
        return icons[type] || 'search';
    }

    // Voice search
    startVoiceSearch() {
        if (!('webkitSpeechRecognition' in window)) {
            alert('Voice search is not supported in your browser. Please use Chrome.');
            return;
        }

        const recognition = new webkitSpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;

        const voiceBtn = document.getElementById('searchVoice');
        voiceBtn.classList.add('listening');
        voiceBtn.innerHTML = '<i class="fas fa-circle"></i>';

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            document.getElementById('searchInput').value = transcript;
            this.performSearch(transcript);
        };

        recognition.onend = () => {
            voiceBtn.classList.remove('listening');
            voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        };

        recognition.start();
    }
}

// Initialize
const smartSearch = new SmartSearch();

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SmartSearch;
}
