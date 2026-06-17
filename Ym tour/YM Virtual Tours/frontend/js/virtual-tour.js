// Virtual Tour Configuration and Logic
const tourLocations = [
    {
        id: 'main-building',
        name: 'Main Building',
        description: 'The iconic main building of Yashwantrao Mohite College, housing administrative offices and classrooms.',
        icon: 'fa-building',
        panorama: 'https://pannellum.org/images/alma.jpg', // Replace with actual college images
        hotSpots: [
            {
                pitch: -2.1,
                yaw: 132.9,
                type: 'scene',
                text: 'Go to Library',
                sceneId: 'library'
            }
        ]
    },
    {
        id: 'library',
        name: 'College Library',
        description: 'State-of-the-art library with extensive collection of books, journals, and digital resources.',
        icon: 'fa-book',
        panorama: 'https://pannellum.org/images/cerro-toco-0.jpg', // Replace with actual college images
        hotSpots: [
            {
                pitch: 14.1,
                yaw: 1.5,
                type: 'scene',
                text: 'Go to Computer Lab',
                sceneId: 'computer-lab'
            },
            {
                pitch: -0.9,
                yaw: 222.6,
                type: 'scene',
                text: 'Back to Main Building',
                sceneId: 'main-building'
            }
        ]
    },
    {
        id: 'computer-lab',
        name: 'Computer Laboratory',
        description: 'Modern computer lab equipped with latest technology and high-speed internet.',
        icon: 'fa-laptop',
        panorama: 'https://pannellum.org/images/jfk.jpg', // Replace with actual college images
        hotSpots: [
            {
                pitch: -0.6,
                yaw: 37.1,
                type: 'scene',
                text: 'Go to Science Lab',
                sceneId: 'science-lab'
            }
        ]
    },
    {
        id: 'science-lab',
        name: 'Science Laboratory',
        description: 'Well-equipped science labs for Physics, Chemistry, and Biology experiments.',
        icon: 'fa-flask',
        panorama: 'https://pannellum.org/images/bma-0.jpg', // Replace with actual college images
        hotSpots: []
    },
    {
        id: 'auditorium',
        name: 'College Auditorium',
        description: 'Spacious auditorium for events, seminars, and cultural programs.',
        icon: 'fa-theater-masks',
        panorama: 'https://pannellum.org/images/alma.jpg', // Replace with actual college images
        hotSpots: []
    },
    {
        id: 'sports-ground',
        name: 'Sports Ground',
        description: 'Large sports ground for cricket, football, and athletics.',
        icon: 'fa-running',
        panorama: 'https://pannellum.org/images/cerro-toco-0.jpg', // Replace with actual college images
        hotSpots: []
    },
    {
        id: 'cafeteria',
        name: 'College Cafeteria',
        description: 'Modern cafeteria serving hygienic and nutritious food.',
        icon: 'fa-utensils',
        panorama: 'https://pannellum.org/images/jfk.jpg', // Replace with actual college images
        hotSpots: []
    },
    {
        id: 'garden',
        name: 'College Garden',
        description: 'Beautiful green garden providing a peaceful environment for students.',
        icon: 'fa-tree',
        panorama: 'https://pannellum.org/images/bma-0.jpg', // Replace with actual college images
        hotSpots: []
    }
];

let currentLocationIndex = 0;
let viewer;
let autoRotate = false;

// Initialize Tour
document.addEventListener('DOMContentLoaded', function() {
    // Show loading screen
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Initialize Pannellum viewer
    setTimeout(() => {
        initializeTour();
        loadingScreen.classList.add('hidden');
        
        // Track tour start
        trackAnalytics('tour_started', {
            timestamp: new Date().toISOString(),
            startLocation: tourLocations[0].id
        });
    }, 2000);

    // Populate location navigator
    populateLocationNavigator();

    // Event listeners
    document.getElementById('prevLocation').addEventListener('click', previousLocation);
    document.getElementById('nextLocation').addEventListener('click', nextLocation);
    document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);
    document.getElementById('autoRotateBtn').addEventListener('click', toggleAutoRotate);
    document.getElementById('exitTour').addEventListener('click', exitTour);

    // Chatbot events
    document.getElementById('openChatbot').addEventListener('click', openChatbot);
    document.getElementById('closeChat').addEventListener('click', closeChatbot);
});

// Initialize Pannellum Viewer
function initializeTour() {
    const firstLocation = tourLocations[currentLocationIndex];
    
    viewer = pannellum.viewer('panorama', {
        type: 'equirectangular',
        panorama: firstLocation.panorama,
        autoLoad: true,
        showControls: true,
        showFullscreenCtrl: false,
        showZoomCtrl: true,
        mouseZoom: true,
        autoRotate: -2,
        compass: true,
        hotSpots: firstLocation.hotSpots,
        hotSpotDebug: false
    });

    updateLocationInfo(firstLocation);
    
    // Add scene change listener
    viewer.on('scenechange', function(sceneId) {
        const locationIndex = tourLocations.findIndex(loc => loc.id === sceneId);
        if (locationIndex !== -1) {
            currentLocationIndex = locationIndex;
            updateLocationInfo(tourLocations[locationIndex]);
            updateActiveLocation();
            
            // Track location visit
            trackAnalytics('location_visited', {
                locationId: sceneId,
                locationName: tourLocations[locationIndex].name,
                timestamp: new Date().toISOString()
            });
        }
    });
}

// Populate Location Navigator
function populateLocationNavigator() {
    const locationGrid = document.getElementById('locationGrid');
    
    tourLocations.forEach((location, index) => {
        const locationItem = document.createElement('div');
        locationItem.className = 'location-item';
        if (index === 0) locationItem.classList.add('active');
        locationItem.innerHTML = `
            <i class="fas ${location.icon}"></i>
            <span>${location.name}</span>
        `;
        locationItem.addEventListener('click', () => loadLocation(index));
        locationGrid.appendChild(locationItem);
    });
}

// Load Specific Location
function loadLocation(index) {
    if (index < 0 || index >= tourLocations.length) return;
    
    currentLocationIndex = index;
    const location = tourLocations[index];
    
    viewer.loadScene(location.id, location.panorama, location.hotSpots);
    updateLocationInfo(location);
    updateActiveLocation();
    
    // Track location change
    trackAnalytics('location_changed', {
        locationId: location.id,
        locationName: location.name,
        method: 'navigator',
        timestamp: new Date().toISOString()
    });
}

// Update Location Info
function updateLocationInfo(location) {
    document.getElementById('locationName').textContent = location.name;
    document.getElementById('locationDesc').textContent = location.description;
}

// Update Active Location in Navigator
function updateActiveLocation() {
    const items = document.querySelectorAll('.location-item');
    items.forEach((item, index) => {
        item.classList.toggle('active', index === currentLocationIndex);
    });
}

// Navigation Functions
function previousLocation() {
    const newIndex = (currentLocationIndex - 1 + tourLocations.length) % tourLocations.length;
    loadLocation(newIndex);
}

function nextLocation() {
    const newIndex = (currentLocationIndex + 1) % tourLocations.length;
    loadLocation(newIndex);
}

// Toggle Fullscreen
function toggleFullscreen() {
    const elem = document.documentElement;
    
    if (!document.fullscreenElement) {
        elem.requestFullscreen().catch(err => {
            console.error('Error attempting to enable fullscreen:', err);
        });
        document.getElementById('fullscreenBtn').innerHTML = '<i class="fas fa-compress"></i>';
    } else {
        document.exitFullscreen();
        document.getElementById('fullscreenBtn').innerHTML = '<i class="fas fa-expand"></i>';
    }
}

// Toggle Auto Rotate
function toggleAutoRotate() {
    autoRotate = !autoRotate;
    
    if (autoRotate) {
        viewer.setAutoRotate(-2);
        document.getElementById('autoRotateBtn').style.background = 'var(--accent-color)';
    } else {
        viewer.setAutoRotate(false);
        document.getElementById('autoRotateBtn').style.background = 'rgba(255, 255, 255, 0.2)';
    }
}

// Exit Tour
function exitTour() {
    if (confirm('Are you sure you want to exit the virtual tour?')) {
        // Track tour exit
        trackAnalytics('tour_exited', {
            duration: calculateTourDuration(),
            locationsVisited: getVisitedLocations(),
            timestamp: new Date().toISOString()
        });
        
        window.location.href = 'index.html';
    }
}

// Chatbot Functions
function openChatbot() {
    document.getElementById('chatbotModal').classList.add('active');
    
    // Track chatbot open
    trackAnalytics('chatbot_opened', {
        fromLocation: tourLocations[currentLocationIndex].id,
        timestamp: new Date().toISOString()
    });
}

function closeChatbot() {
    document.getElementById('chatbotModal').classList.remove('active');
}

// Analytics Tracking
function trackAnalytics(eventName, data) {
    // Store in localStorage for now
    const analytics = JSON.parse(localStorage.getItem('tourAnalytics') || '[]');
    analytics.push({
        event: eventName,
        data: data,
        userId: localStorage.getItem('userId') || 'anonymous',
        sessionId: getSessionId()
    });
    localStorage.setItem('tourAnalytics', JSON.stringify(analytics));
    
    // In production, send to backend API
    if (typeof API_BASE_URL !== 'undefined') {
        fetch(`${API_BASE_URL}/api/analytics/track`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                event: eventName,
                data: data
            })
        }).catch(err => console.error('Analytics error:', err));
    }
}

// Helper Functions
function getSessionId() {
    let sessionId = sessionStorage.getItem('tourSessionId');
    if (!sessionId) {
        sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        sessionStorage.setItem('tourSessionId', sessionId);
        sessionStorage.setItem('tourStartTime', Date.now());
    }
    return sessionId;
}

function calculateTourDuration() {
    const startTime = parseInt(sessionStorage.getItem('tourStartTime') || Date.now());
    return Math.floor((Date.now() - startTime) / 1000); // Duration in seconds
}

function getVisitedLocations() {
    const analytics = JSON.parse(localStorage.getItem('tourAnalytics') || '[]');
    const visited = new Set();
    analytics.forEach(item => {
        if (item.event === 'location_visited' && item.data.locationId) {
            visited.add(item.data.locationId);
        }
    });
    return Array.from(visited);
}

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'ArrowLeft':
            previousLocation();
            break;
        case 'ArrowRight':
            nextLocation();
            break;
        case 'f':
        case 'F':
            toggleFullscreen();
            break;
        case 'Escape':
            if (document.getElementById('chatbotModal').classList.contains('active')) {
                closeChatbot();
            }
            break;
    }
});

// Save tour progress for logged-in users
function saveTourProgress() {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user) {
        const progress = {
            userId: user.id,
            currentLocation: tourLocations[currentLocationIndex].id,
            visitedLocations: getVisitedLocations(),
            lastVisit: new Date().toISOString()
        };
        
        localStorage.setItem('tourProgress_' + user.id, JSON.stringify(progress));
        
        // Send to backend
        if (typeof API_BASE_URL !== 'undefined') {
            fetch(`${API_BASE_URL}/api/tour/progress`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('token')
                },
                body: JSON.stringify(progress)
            }).catch(err => console.error('Save progress error:', err));
        }
    }
}

// Auto-save progress every 30 seconds
setInterval(saveTourProgress, 30000);

// Save progress on page unload
window.addEventListener('beforeunload', saveTourProgress);
