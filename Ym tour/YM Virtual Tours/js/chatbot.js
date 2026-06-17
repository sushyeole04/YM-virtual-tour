// SrIsh - AI Chatbot Guide for Yashwantrao Mohite College

const chatbotResponses = {
    courses: {
        keywords: ['course', 'courses', 'program', 'programs', 'degree', 'study', 'subjects'],
        response: `
            <p><strong>Courses Offered at YM College:</strong></p>
            <ul>
                <li>🎓 <strong>Arts:</strong> B.A., M.A. in various subjects</li>
                <li>💼 <strong>Commerce:</strong> B.Com, M.Com</li>
                <li>🔬 <strong>Science:</strong> B.Sc., M.Sc. (Physics, Chemistry, Biology, Mathematics)</li>
                <li>💻 <strong>Computer Science:</strong> BCA, MCA</li>
                <li>📚 <strong>Management:</strong> BBA, MBA</li>
            </ul>
            <p>Would you like to know more about a specific course?</p>
        `
    },
    admission: {
        keywords: ['admission', 'apply', 'application', 'enroll', 'join', 'how to apply', 'admission process'],
        response: `
            <p><strong>Admission Process:</strong></p>
            <ol>
                <li>📝 Fill the online application form</li>
                <li>📄 Submit required documents</li>
                <li>💳 Pay the application fee</li>
                <li>✅ Wait for merit list announcement</li>
                <li>🎓 Complete the admission formalities</li>
            </ol>
            <p><strong>Ready to apply?</strong></p>
            <a href="http://49.248.145.37:98/" target="_blank" class="apply-link">
                <i class="fas fa-graduation-cap"></i> Apply for Admission Now
            </a>
        `
    },
    facilities: {
        keywords: ['facility', 'facilities', 'infrastructure', 'amenities', 'campus'],
        response: `
            <p><strong>Campus Facilities:</strong></p>
            <ul>
                <li>📚 <strong>Library:</strong> Extensive collection with digital resources</li>
                <li>💻 <strong>Computer Labs:</strong> Latest technology and high-speed internet</li>
                <li>🔬 <strong>Science Labs:</strong> Well-equipped for practical learning</li>
                <li>🎭 <strong>Auditorium:</strong> For events and cultural programs</li>
                <li>⚽ <strong>Sports Ground:</strong> Cricket, Football, Athletics</li>
                <li>🍽️ <strong>Cafeteria:</strong> Hygienic and nutritious food</li>
                <li>🌳 <strong>Garden:</strong> Peaceful green environment</li>
                <li>🚌 <strong>Transport:</strong> College bus service</li>
            </ul>
            <p>Click on any location in the navigator to explore!</p>
        `
    },
    contact: {
        keywords: ['contact', 'phone', 'email', 'address', 'location', 'reach'],
        response: `
            <p><strong>Contact Information:</strong></p>
            <ul>
                <li>📍 <strong>Address:</strong> Yashwantrao Mohite College, Maharashtra</li>
                <li>📞 <strong>Phone:</strong> +91-XXXXXXXXXX</li>
                <li>📧 <strong>Email:</strong> info@ymcollege.edu.in</li>
                <li>🌐 <strong>Website:</strong> www.ymcollege.edu.in</li>
            </ul>
            <p><strong>Office Hours:</strong> Monday to Saturday, 9:00 AM - 5:00 PM</p>
        `
    },
    fees: {
        keywords: ['fee', 'fees', 'cost', 'price', 'tuition', 'charges'],
        response: `
            <p><strong>Fee Structure:</strong></p>
            <p>Fee varies by course and category. Here's an approximate range:</p>
            <ul>
                <li>💰 <strong>Arts/Commerce:</strong> ₹15,000 - ₹25,000 per year</li>
                <li>💰 <strong>Science:</strong> ₹20,000 - ₹35,000 per year</li>
                <li>💰 <strong>Professional Courses:</strong> ₹40,000 - ₹80,000 per year</li>
            </ul>
            <p><em>Note: Fees are subject to change. Please check the official admission portal for exact details.</em></p>
            <a href="http://49.248.145.37:98/" target="_blank" class="apply-link">
                <i class="fas fa-info-circle"></i> View Detailed Fee Structure
            </a>
        `
    },
    scholarship: {
        keywords: ['scholarship', 'financial aid', 'concession', 'waiver'],
        response: `
            <p><strong>Scholarship Opportunities:</strong></p>
            <ul>
                <li>🏆 Merit-based scholarships</li>
                <li>💼 Government scholarships (SC/ST/OBC/Minority)</li>
                <li>🎓 Sports scholarships</li>
                <li>📚 Need-based financial assistance</li>
            </ul>
            <p>Scholarship applications are processed during admission. Contact the office for more details.</p>
        `
    },
    placements: {
        keywords: ['placement', 'placements', 'job', 'career', 'recruitment', 'companies'],
        response: `
            <p><strong>Placement & Career Support:</strong></p>
            <ul>
                <li>🏢 Active placement cell</li>
                <li>💼 Campus recruitment drives</li>
                <li>📊 Career counseling sessions</li>
                <li>🎯 Skill development programs</li>
                <li>🤝 Industry partnerships</li>
            </ul>
            <p>Top recruiters include IT companies, banks, educational institutions, and government organizations.</p>
        `
    },
    hostel: {
        keywords: ['hostel', 'accommodation', 'residence', 'stay', 'room'],
        response: `
            <p><strong>Hostel Facilities:</strong></p>
            <ul>
                <li>🏠 Separate hostels for boys and girls</li>
                <li>🛏️ Well-furnished rooms</li>
                <li>🍽️ Mess facility with nutritious food</li>
                <li>📚 Study rooms</li>
                <li>🔒 24/7 security</li>
                <li>💡 Power backup</li>
            </ul>
            <p>Hostel admission is subject to availability. Apply early!</p>
        `
    },
    library: {
        keywords: ['library', 'books', 'reading', 'study material'],
        response: `
            <p><strong>Library Features:</strong></p>
            <ul>
                <li>📚 Over 50,000+ books</li>
                <li>📰 National & international journals</li>
                <li>💻 Digital library access</li>
                <li>🖥️ E-resources and databases</li>
                <li>📖 Reference section</li>
                <li>🪑 Spacious reading hall</li>
            </ul>
            <p>Click "Library" in the tour navigator to explore virtually!</p>
        `
    },
    sports: {
        keywords: ['sport', 'sports', 'game', 'games', 'athletics', 'cricket', 'football'],
        response: `
            <p><strong>Sports & Athletics:</strong></p>
            <ul>
                <li>⚽ Football & Cricket grounds</li>
                <li>🏸 Badminton & Table Tennis</li>
                <li>🏃 Athletics track</li>
                <li>🏋️ Gymnasium</li>
                <li>🏆 Inter-college competitions</li>
                <li>👨‍🏫 Professional coaches</li>
            </ul>
            <p>We encourage students to participate in sports for holistic development!</p>
        `
    },
    events: {
        keywords: ['event', 'events', 'fest', 'festival', 'cultural', 'technical'],
        response: `
            <p><strong>College Events & Festivals:</strong></p>
            <ul>
                <li>🎭 Annual cultural fest</li>
                <li>💻 Technical symposium</li>
                <li>📚 Academic seminars</li>
                <li>🎨 Art exhibitions</li>
                <li>🎤 Guest lectures</li>
                <li>🏆 Sports day</li>
            </ul>
            <p>Stay connected for upcoming events and participate actively!</p>
        `
    },
    location: {
        keywords: ['where', 'location', 'address', 'how to reach', 'directions'],
        response: `
            <p><strong>How to Reach YM College:</strong></p>
            <ul>
                <li>🚌 <strong>By Bus:</strong> Regular bus service from major cities</li>
                <li>🚂 <strong>By Train:</strong> Nearest railway station is 15 km away</li>
                <li>✈️ <strong>By Air:</strong> Nearest airport is 80 km away</li>
                <li>🚗 <strong>By Road:</strong> Well-connected by state highways</li>
            </ul>
            <p>College provides bus service for students from nearby areas.</p>
        `
    }
};

// Default responses
const defaultResponses = [
    "I'm here to help! You can ask me about courses, admissions, facilities, or anything else about Yashwantrao Mohite College.",
    "That's a great question! Let me help you with information about our college. Try asking about courses, admission process, or facilities.",
    "I'd love to help! You can ask me about our programs, campus facilities, admission process, or contact information."
];

// Greeting responses
const greetings = ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'];

// Initialize chatbot
document.addEventListener('DOMContentLoaded', function() {
    const sendBtn = document.getElementById('sendMessage');
    const chatInput = document.getElementById('chatInput');
    const voiceBtn = document.getElementById('voiceInput');
    const quickBtns = document.querySelectorAll('.quick-btn');

    // Send message on button click
    sendBtn.addEventListener('click', sendMessage);

    // Send message on Enter key
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Quick action buttons
    quickBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const query = this.getAttribute('data-query');
            handleQuickAction(query);
        });
    });

    // Voice input (basic implementation)
    voiceBtn.addEventListener('click', startVoiceInput);

    // Personalized greeting
    showPersonalizedGreeting();
});

// Send Message
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addMessage(message, 'user');
    
    // Clear input
    input.value = '';
    
    // Process and respond
    setTimeout(() => {
        const response = getBotResponse(message);
        addMessage(response, 'bot');
        
        // Track chatbot interaction
        trackChatbotInteraction(message, response);
    }, 500);
}

// Add Message to Chat
function addMessage(content, type) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'user' ? 'user-message' : 'bot-message';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = type === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.innerHTML = `<p>${content}</p>`;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(messageContent);
    messagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Get Bot Response
function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Check for greetings
    if (greetings.some(greeting => lowerMessage.includes(greeting))) {
        const user = JSON.parse(localStorage.getItem('user') || 'null');
        const name = user ? user.name : 'there';
        return `Hello ${name}! 👋 Welcome to Yashwantrao Mohite College virtual tour. How can I assist you today?`;
    }
    
    // Check for tour navigation commands
    if (lowerMessage.includes('show') || lowerMessage.includes('go to') || lowerMessage.includes('take me to')) {
        return handleTourNavigation(lowerMessage);
    }
    
    // Check predefined responses
    for (const [key, data] of Object.entries(chatbotResponses)) {
        if (data.keywords.some(keyword => lowerMessage.includes(keyword))) {
            return data.response;
        }
    }
    
    // Default response
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Handle Quick Actions
function handleQuickAction(query) {
    const responses = {
        courses: chatbotResponses.courses.response,
        admission: chatbotResponses.admission.response,
        facilities: chatbotResponses.facilities.response,
        contact: chatbotResponses.contact.response
    };
    
    addMessage(responses[query] || defaultResponses[0], 'bot');
    
    // Track quick action
    trackChatbotInteraction('quick_action_' + query, responses[query]);
}

// Handle Tour Navigation via Voice/Text
function handleTourNavigation(message) {
    const query = message.toLowerCase();

    // Build alias map dynamically from tourLocations
    const aliases = {
        'main building': 'main-building',
        'building': 'main-building',
        'library': 'library',
        'lib': 'library',
        'computer lab': 'cs-lab',
        'cs lab': 'cs-lab',
        'computer science': 'cs-lab',
        'department': 'cs-lab',
        'hod office': 'hod-office',
        'hod': 'hod-office',
        'garden': 'garden',
        'cafeteria': 'cafeteria',
        'cafe': 'cafeteria',
        'sports ground': 'sports-ground',
        'ground': 'sports-ground',
        'admin office': 'admin-office',
        'administration': 'admin-office',
        'staff parking': 'staff-parking',
        'student parking': 'student-parking',
        'parking': 'student-parking'
    };

    // Try exact alias match
    for (const [key, id] of Object.entries(aliases)) {
        if (query.includes(key)) {
            const idx = typeof tourLocations !== 'undefined' ? tourLocations.findIndex(l => l.id === id) : -1;
            if (idx >= 0) {
                document.getElementById('chatbotModal').classList.remove('active');
                if (typeof loadLocation === 'function') {
                    loadLocation(idx);
                }
                // Track chatbot navigation
                if (typeof trackAnalytics === 'function') {
                    trackAnalytics('chatbot_navigation', {
                        targetId: tourLocations[idx].id,
                        targetName: tourLocations[idx].name,
                        method: 'chatbot',
                        query: message,
                        timestamp: new Date().toISOString()
                    });
                }
                return `Taking you to the ${tourLocations[idx].name}... 🚀`;
            }
        }
    }

    // Fallback: fuzzy match against location names
    if (typeof tourLocations !== 'undefined') {
        let bestIdx = -1;
        let bestScore = 0;
        tourLocations.forEach((loc, i) => {
            const name = (loc.name || '').toLowerCase();
            const id = (loc.id || '').toLowerCase();
            let score = 0;
            if (query.includes(name)) score += 3;
            if (query.includes(id.replace(/-/g, ' '))) score += 2;
            if (name.split(' ').some(w => w.length > 3 && query.includes(w))) score += 1;
            if (score > bestScore) { bestScore = score; bestIdx = i; }
        });
        if (bestIdx >= 0) {
            document.getElementById('chatbotModal').classList.remove('active');
            if (typeof loadLocation === 'function') {
                loadLocation(bestIdx);
            }
            if (typeof trackAnalytics === 'function') {
                trackAnalytics('chatbot_navigation', {
                    targetId: tourLocations[bestIdx].id,
                    targetName: tourLocations[bestIdx].name,
                    method: 'chatbot_fuzzy',
                    query: message,
                    timestamp: new Date().toISOString()
                });
            }
            return `Taking you to the ${tourLocations[bestIdx].name}... 🚀`;
        }
    }

    const available = typeof tourLocations !== 'undefined' ? tourLocations.map(l => l.name).join(', ') : 'Main Building, Library, Sports Ground, Cafeteria, Garden';
    return `I can take you to any of these: ${available}. Try: "show library" or "take me to sports ground".`;
}

// Voice Input (Basic Implementation)
function startVoiceInput() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;
        
        recognition.onstart = function() {
            document.getElementById('voiceInput').style.background = '#e74c3c';
            document.getElementById('chatInput').placeholder = 'Listening...';
        };
        
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            document.getElementById('chatInput').value = transcript;
            sendMessage();
        };
        
        recognition.onerror = function(event) {
            console.error('Speech recognition error:', event.error);
            alert('Voice input error. Please try again or type your message.');
        };
        
        recognition.onend = function() {
            document.getElementById('voiceInput').style.background = 'var(--accent-color)';
            document.getElementById('chatInput').placeholder = 'Ask me anything about the college...';
        };
        
        recognition.start();
    } else {
        alert('Voice input is not supported in your browser. Please use Chrome or Edge.');
    }
}

// Personalized Greeting
function showPersonalizedGreeting() {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user) {
        const hour = new Date().getHours();
        let greeting = 'Hello';
        
        if (hour < 12) greeting = 'Good morning';
        else if (hour < 18) greeting = 'Good afternoon';
        else greeting = 'Good evening';
        
        setTimeout(() => {
            addMessage(`${greeting}, ${user.name}! 👋 Welcome back to the virtual tour. How can I help you today?`, 'bot');
        }, 1000);
    }
}

// Track Chatbot Interactions
function trackChatbotInteraction(query, response) {
    const interaction = {
        query: query,
        response: response.substring(0, 100), // First 100 chars
        timestamp: new Date().toISOString(),
        userId: localStorage.getItem('userId') || 'anonymous'
    };
    
    // Store locally
    const interactions = JSON.parse(localStorage.getItem('chatbotInteractions') || '[]');
    interactions.push(interaction);
    localStorage.setItem('chatbotInteractions', JSON.stringify(interactions));
    
    // Send to backend
    if (typeof API_BASE_URL !== 'undefined') {
        fetch(`${API_BASE_URL}/api/analytics/chatbot`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(interaction)
        }).catch(err => console.error('Chatbot analytics error:', err));
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getBotResponse, handleTourNavigation };
}
