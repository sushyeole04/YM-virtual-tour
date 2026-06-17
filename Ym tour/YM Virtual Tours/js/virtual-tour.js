// Virtual Tour Configuration and Logic
const tourLocations = [
    {
        id: 'main-building',
        name: 'Main Building',
        description: 'The iconic main building of Yashwantrao Mohite College, housing administrative offices and classrooms.',
        icon: 'fa-building',
        tileFolder: 'marzipano/main building/app-files/tiles/0-main-building',
        faceSize: 1008,
        levels: [
            { tileSize: 256, size: 256, fallbackOnly: true },
            { tileSize: 512, size: 512 },
            { tileSize: 512, size: 1024 }

        ],
        initialView: { yaw: -0.07, pitch: 0.01, fov: 1.56 },
        hotSpots: [
            {
                pitch: -0.05,
                yaw: 2.3,
                type: 'scene',
                text: 'Go to Library',
                sceneId: 'library'
            },
            {
                pitch: 0,
                yaw: -1.8,
                type: 'scene',
                text: 'Go to Staff Parking',
                sceneId: 'staff-parking'
            },
            {
                pitch: 0.05,
                yaw: -0.2,
                type: 'info',
                text: 'About Main Building',
                info: 'The Main Building houses administrative offices, classrooms, the auditorium, and key student services.'
            }
        ]
    },
    {
        id: 'library',
        name: 'College Library',
        description: 'State-of-the-art library with extensive collection of books, journals, and digital resources.',
        icon: 'fa-book',
        tileFolder: 'marzipano/library/app-files/tiles/0-library',
        faceSize: 1969,
        levels: [
            { tileSize: 256, size: 256, fallbackOnly: true },
            { tileSize: 512, size: 512 },
            { tileSize: 512, size: 1024 },
            { tileSize: 512, size: 2048 }
        ],
        initialView: { yaw: -0.17, pitch: 0, fov: 1.56 },
        hotSpots: [
            {
                pitch: 0,
                yaw: 0.5,
                type: 'scene',
                text: 'Go to CS Lab',
                sceneId: 'cs-lab'
            },
            {
                pitch: 0,
                yaw: -2.6,
                type: 'scene',
                text: 'Back to Main Building',
                sceneId: 'main-building'
            }
        ]
    },
    {
        id: 'cs-lab',
        name: 'Computer Science Lab',
        description: 'Modern computer lab equipped with latest technology and high-speed internet.',
        icon: 'fa-laptop',
        tileFolder: 'marzipano/cs lab1/app-files/tiles/0-lab1',
        faceSize: 2016,
        levels: [
            { tileSize: 256, size: 256, fallbackOnly: true },
            { tileSize: 512, size: 512 },
            { tileSize: 512, size: 1024 },
            { tileSize: 512, size: 2048 }
        ],
        initialView: { yaw: -0.138, pitch: 0.181, fov: 1.56 },
        hotSpots: [
            {
                pitch: 0,
                yaw: -1.5,
                type: 'scene',
                text: 'Go to Garden',
                sceneId: 'garden'
            },
            {
                pitch: 0,
                yaw: 0.5,
                type: 'scene',
                text: 'Go to HOD Office',
                sceneId: 'hod-office'
            },
            {
                pitch: 0,
                yaw: 0,
                type: 'scene',
                text: 'Go to Library',
                sceneId: 'library'
            }
        ]
    },
    {
        id: 'garden',
        name: 'College Garden',
        description: 'Beautiful green garden providing a peaceful environment for students.',
        icon: 'fa-tree',
        tileFolder: 'marzipano/garden/app-files/tiles/0-garden',
        faceSize: 1008,
        levels: [
            { tileSize: 256, size: 256, fallbackOnly: true },
            { tileSize: 512, size: 512 },
            { tileSize: 512, size: 1024 }
        ],
        initialView: { yaw: -1.047, pitch: -0.027, fov: 1.56 },
        hotSpots: [
            {
                pitch: 0,
                yaw: 1.2,
                type: 'scene',
                text: 'Go to Cafeteria',
                sceneId: 'cafeteria'
            },
            {
                pitch: 0,
                yaw: 0,
                type: 'scene',
                text: 'Back to CS Lab',
                sceneId: 'cs-lab'
            }
        ]
    },
    {
        id: 'cafeteria',
        name: 'College Cafeteria',
        description: 'Modern cafeteria serving hygienic and nutritious food.',
        icon: 'fa-utensils',
        tileFolder: 'marzipano/cafe/app-files/tiles/0-cafe',
        faceSize: 1008,
        levels: [
            { tileSize: 256, size: 256, fallbackOnly: true },
            { tileSize: 512, size: 512 },
            { tileSize: 512, size: 1024 }
        ],
        initialView: { yaw: -0.183, pitch: 0.039, fov: 1.56 },
        hotSpots: [
            {
                pitch: 0,
                yaw: -0.5,
                type: 'scene',
                text: 'Go to Sports Ground',
                sceneId: 'sports-ground'
            },
            {
                pitch: 0,
                yaw: 0,
                type: 'scene',
                text: 'Back to Garden',
                sceneId: 'garden'
            }
        ]
    },
    {
        id: 'sports-ground',
        name: 'Sports Ground',
        description: 'Large sports ground for cricket, football, and athletics.',
        icon: 'fa-running',
        tileFolder: 'marzipano/ground/app-files/tiles/0-ground',
        faceSize: 1008,
        levels: [
            { tileSize: 256, size: 256, fallbackOnly: true },
            { tileSize: 512, size: 512 },
            { tileSize: 512, size: 1024 }
        ],
        initialView: { yaw: 1.074, pitch: -0.307, fov: 1.56 },
        hotSpots: [
            {
                pitch: 0,
                yaw: 2.0,
                type: 'scene',
                text: 'Go to Admin Office',
                sceneId: 'admin-office'
            },
            {
                pitch: 0,
                yaw: -1.0,
                type: 'scene',
                text: 'Go to Student Parking',
                sceneId: 'student-parking'
            },
            {
                pitch: 0,
                yaw: 0,
                type: 'scene',
                text: 'Back to Cafeteria',
                sceneId: 'cafeteria'
            }
        ]
    },
    {
        id: 'admin-office',
        name: 'Admin Office',
        description: 'Administrative office handling student admissions and queries.',
        icon: 'fa-user-tie',
        tileFolder: 'marzipano/admin office/app-files/tiles/0-admin',
        faceSize: 1008,
        levels: [
            { tileSize: 256, size: 256, fallbackOnly: true },
            { tileSize: 512, size: 512 },
            { tileSize: 512, size: 1024 }
        ],
        initialView: { yaw: -1.889, pitch: -0.240, fov: 1.56 },
        hotSpots: [
            {
                pitch: 0,
                yaw: -1.8,
                type: 'scene',
                text: 'Go to HOD Office',
                sceneId: 'hod-office'
            },
            {
                pitch: 0,
                yaw: 0,
                type: 'scene',
                text: 'Back to Sports Ground',
                sceneId: 'sports-ground'
            }
        ]
    },
    {
        id: 'hod-office',
        name: 'HOD Office',
        description: 'Head of Department office for Computer Science.',
        icon: 'fa-briefcase',
        tileFolder: 'marzipano/hod/app-files/tiles/0-hod-',
        faceSize: 1893,
        levels: [
            { tileSize: 256, size: 256, fallbackOnly: true },
            { tileSize: 512, size: 512 },
            { tileSize: 512, size: 1024 },
            { tileSize: 512, size: 2048 }
        ],
        initialView: { yaw: -2.082, pitch: -0.031, fov: 1.56 },
        hotSpots: [
            {
                pitch: 0,
                yaw: -1.0,
                type: 'scene',
                text: 'Back to CS Lab',
                sceneId: 'cs-lab'
            },
            {
                pitch: 0,
                yaw: 0,
                type: 'scene',
                text: 'Back to Admin Office',
                sceneId: 'admin-office'
            }
        ]
    },
    {
        id: 'staff-parking',
        name: 'Staff Parking',
        description: 'Dedicated parking area for faculty and staff members with secure access.',
        icon: 'fa-parking',
        tileFolder: 'marzipano/staff parking/app-files/tiles/0-staff-parking',
        faceSize: 1008,
        levels: [
            { tileSize: 256, size: 256, fallbackOnly: true },
            { tileSize: 512, size: 512 },
            { tileSize: 512, size: 1024 }
        ],
        initialView: { yaw: 0.404, pitch: 0.207, fov: 1.56 },
        hotSpots: [
            {
                pitch: 0,
                yaw: -1.5,
                type: 'scene',
                text: 'Back to Main Building',
                sceneId: 'main-building'
            },
            {
                pitch: 0,
                yaw: 1.2,
                type: 'scene',
                text: 'Go to Student Parking',
                sceneId: 'student-parking'
            }
        ]
    },
    {
        id: 'student-parking',
        name: 'Student Parking',
        description: 'Spacious parking area for students with easy access to college facilities.',
        icon: 'fa-car',
        tileFolder: 'marzipano/student parking/app-files/tiles/0-student-parking',
        faceSize: 2016,
        levels: [
            { tileSize: 256, size: 256, fallbackOnly: true },
            { tileSize: 512, size: 512 },
            { tileSize: 512, size: 1024 },
            { tileSize: 512, size: 2048 }
        ],
        initialView: { yaw: -0.264, pitch: 0.025, fov: 1.56 },
        hotSpots: [
            {
                pitch: 0,
                yaw: 0.8,
                type: 'scene',
                text: 'Go to Sports Ground',
                sceneId: 'sports-ground'
            },
            {
                pitch: 0,
                yaw: -2.0,
                type: 'scene',
                text: 'Back to Staff Parking',
                sceneId: 'staff-parking'
            }
        ]
    }
];

let currentLocationIndex = 0;
let viewer;
let autoRotate = true;
let scenes = {};
let currentScene = null;

// Initialize Tour
document.addEventListener('DOMContentLoaded', function() {
    // Show loading screen
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Initialize Pannellum viewer
    setTimeout(() => {
        initializeTour();
        loadingScreen.classList.add('hidden');
        // Reflect auto-rotate state on button at startup
        if (autoRotate) {
            const btn = document.getElementById('autoRotateBtn');
            if (btn) btn.style.background = 'var(--accent-color)';
        }
        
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

    // Student Navigator setup
    setupStudentNavigator();
});

// Initialize Marzipano Viewer
function initializeTour() {
    const panoElement = document.getElementById('panorama');
    
    console.log('Initializing Marzipano viewer...');
    console.log('Panorama element:', panoElement);
    
    // Create Marzipano viewer
    viewer = new Marzipano.Viewer(panoElement, {
        controls: {
            mouseViewMode: 'drag'
        }
    });
    
    console.log('Viewer created:', viewer);
    
    // Create scenes for each location
    tourLocations.forEach((location) => {
        // Create tile URL using Marzipano's fromString method
        // URL pattern: {tileFolder}/{z}/{f}/{y}/{x}.jpg where z=level, f=face
        const urlPrefix = location.tileFolder;
        const source = Marzipano.ImageUrlSource.fromString(
            urlPrefix + "/{z}/{f}/{y}/{x}.jpg",
            { cubeMapPreviewUrl: urlPrefix + "/preview.jpg" }
        );
        
        // Create cube geometry with levels
        const geometry = new Marzipano.CubeGeometry(location.levels);
        
        // Create view with initial parameters (use faceSize for limiter)
        const limiter = Marzipano.RectilinearView.limit.traditional(
            location.faceSize, 
            100 * Math.PI / 180, 
            120 * Math.PI / 180
        );
        const view = new Marzipano.RectilinearView(location.initialView, limiter);
        
        // Create scene
        const scene = viewer.createScene({
            source: source,
            geometry: geometry,
            view: view,
            pinFirstLevel: true
        });
        
        // Prepare hotspots and ensure an info hotspot exists
        const hotSpots = Array.isArray(location.hotSpots) ? [...location.hotSpots] : [];
        const hasInfo = hotSpots.some(h => h.type === 'info');
        if (!hasInfo) {
            hotSpots.push({
                pitch: 0.05,
                yaw: 0,
                type: 'info',
                text: `About ${location.name}`,
                info: location.description || ''
            });
        }

        // Add hotspots
        hotSpots.forEach(hotSpot => {
            const hotspotElement = createHotspotElement(hotSpot);
            scene.hotspotContainer().createHotspot(hotspotElement, {
                yaw: hotSpot.yaw,
                pitch: hotSpot.pitch
            });
        });
        
        scenes[location.id] = scene;
        console.log(`Scene created for ${location.name} (${location.id})`);
    });
    
    console.log('All scenes created:', Object.keys(scenes));
    
    // Switch to first scene
    const firstLocation = tourLocations[currentLocationIndex];
    currentScene = scenes[firstLocation.id];
    console.log('Switching to first scene:', firstLocation.name);
    
    currentScene.switchTo();
    
    updateLocationInfo(firstLocation);
    
    // Start auto-rotation if enabled
    if (autoRotate) {
        startAutoRotate();
    }
    
    console.log('Tour initialization complete!');
}

// Create hotspot element
function createHotspotElement(hotSpot) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('marzipano-hotspot');
    wrapper.style.cssText = `
        width: 50px;
        height: 50px;
        background: rgba(255, 255, 255, 0.8);
        border-radius: 50%;
        border: 3px solid var(--accent-color, #4CAF50);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        transition: all 0.3s ease;
        pointer-events: auto;
        z-index: 1200;
    `;
    
    const icon = document.createElement('i');
    const isReverse = hotSpot.type === 'scene' && /\bback\b/i.test(hotSpot.text || '');
    icon.className = hotSpot.type === 'info'
        ? 'fas fa-info-circle'
        : `fas ${isReverse ? 'fa-arrow-left' : 'fa-arrow-right'}`;
    icon.style.cssText = 'color: var(--accent-color, #4CAF50); font-size: 20px; transition: transform 0.2s ease;';
    wrapper.appendChild(icon);
    
    const label = document.createElement('div');
    label.textContent = hotSpot.text;
    label.style.cssText = `
        position: absolute;
        top: 60px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 5px 10px;
        border-radius: 5px;
        white-space: nowrap;
        font-size: 14px;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    wrapper.appendChild(label);

    // Optional info panel for 'info' hotspots
    let infoPanel;
    let infoOpen = false;
    let wasAutoRotateOn = false;
    if (hotSpot.type === 'info') {
        infoPanel = document.createElement('div');
        infoPanel.innerHTML = `<strong>${hotSpot.text}</strong><br>${hotSpot.info || ''}`;
        infoPanel.style.cssText = `
            position: absolute;
            top: 70px;
            left: 50%;
            transform: translateX(-50%);
            background: #ffffff;
            color: #222;
            padding: 10px 12px;
            border-radius: 8px;
            box-shadow: 0 6px 20px rgba(0,0,0,0.25);
            font-size: 13px;
            line-height: 1.4;
            min-width: 220px;
            max-width: 260px;
            border: 1px solid rgba(0,0,0,0.1);
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.2s ease;
        `;
        wrapper.appendChild(infoPanel);
    }
    
    wrapper.addEventListener('mouseenter', () => {
        icon.style.transform = 'scale(1.2)';
        label.style.opacity = '1';
    });
    
    wrapper.addEventListener('mouseleave', () => {
        icon.style.transform = 'scale(1)';
        label.style.opacity = '0';
        // Do not auto-close a clicked-open info panel on hover out
        if (hotSpot.type !== 'info' && infoPanel) {
            infoPanel.style.opacity = '0';
            infoPanel.style.pointerEvents = 'none';
        }
    });
    
    wrapper.addEventListener('click', (e) => {
        e.stopPropagation();
        if (hotSpot.type === 'scene') {
            // Track hotspot click
            if (typeof trackAnalytics === 'function') {
                const fromId = tourLocations[currentLocationIndex]?.id;
                trackAnalytics('hotspot_clicked', {
                    fromLocationId: fromId,
                    toLocationId: hotSpot.sceneId,
                    text: hotSpot.text,
                    yaw: hotSpot.yaw,
                    pitch: hotSpot.pitch,
                    timestamp: new Date().toISOString()
                });
            }
            const locationIndex = tourLocations.findIndex(loc => loc.id === hotSpot.sceneId);
            if (locationIndex !== -1) {
                loadLocation(locationIndex);
            }
        } else if (hotSpot.type === 'info') {
            if (infoPanel) {
                const isVisible = infoPanel.style.opacity === '1';
                infoOpen = !isVisible;
                infoPanel.style.opacity = infoOpen ? '1' : '0';
                infoPanel.style.pointerEvents = infoOpen ? 'auto' : 'none';
                // Pause autorotate while info panel is open
                if (infoOpen) {
                    wasAutoRotateOn = autoRotate;
                    if (autoRotate) {
                        stopAutoRotate();
                    }
                } else if (wasAutoRotateOn) {
                    startAutoRotate();
                }
                // Track info hotspot toggle
                if (typeof trackAnalytics === 'function') {
                    const fromId = tourLocations[currentLocationIndex]?.id;
                    trackAnalytics('info_hotspot_toggled', {
                        locationId: fromId,
                        text: hotSpot.text,
                        yaw: hotSpot.yaw,
                        pitch: hotSpot.pitch,
                        visible: infoOpen,
                        timestamp: new Date().toISOString()
                    });
                }
            }
        }
    });

    // Close info panel when clicking anywhere else
    if (hotSpot.type === 'info') {
        document.addEventListener('click', () => {
            if (infoPanel && infoOpen) {
                infoOpen = false;
                infoPanel.style.opacity = '0';
                infoPanel.style.pointerEvents = 'none';
                if (wasAutoRotateOn) {
                    startAutoRotate();
                }
            }
        });
        // Prevent closing when clicking inside the info panel
        if (infoPanel) {
            infoPanel.addEventListener('click', (e) => e.stopPropagation());
        }
    }
    
    return wrapper;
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
    
    // Switch to the scene
    currentScene = scenes[location.id];
    currentScene.switchTo({
        transitionDuration: 1000
    });
    
    updateLocationInfo(location);
    updateActiveLocation();
    
    // Track location change
    trackAnalytics('location_changed', {
        locationId: location.id,
        locationName: location.name,
        method: 'navigator',
        timestamp: new Date().toISOString()
    });
    
    // Track location visit
    trackAnalytics('location_visited', {
        locationId: location.id,
        locationName: location.name,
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
        startAutoRotate();
        document.getElementById('autoRotateBtn').style.background = 'var(--accent-color)';
    } else {
        stopAutoRotate();
        document.getElementById('autoRotateBtn').style.background = 'rgba(255, 255, 255, 0.2)';
    }
}

// Auto-rotate animation
let autorotateAnimation;

function startAutoRotate() {
    if (!viewer || !currentScene) return;
    
    const velocity = 0.1; // Slow speed (left-to-right)
    autorotateAnimation = Marzipano.autorotate({
        yawSpeed: velocity,
        targetPitch: 0,
        targetFov: Math.PI / 2
    });
    
    viewer.startMovement(autorotateAnimation);
    viewer.setIdleMovement(3000, autorotateAnimation);
}

function stopAutoRotate() {
    if (viewer && autorotateAnimation) {
        viewer.stopMovement();
        viewer.setIdleMovement(Infinity);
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

// Student Navigator
let studentIndex = [];
let classroomIndex = [];
let activeStudentTab = 'locations'; // 'locations' | 'classrooms'

async function fetchClassroomsFromBackend() {
    try {
        const cacheRaw = localStorage.getItem('vt_classrooms');
        if (cacheRaw) {
            const cached = JSON.parse(cacheRaw);
            // cache validity: 10 minutes
            if (Date.now() - (cached.timestamp || 0) < 10 * 60 * 1000 && Array.isArray(cached.data)) {
                return cached.data;
            }
        }
        if (typeof API_CONFIG !== 'undefined') {
            const url = getApiUrl(API_CONFIG.ENDPOINTS.CLASSROOMS);
            const res = await fetch(url, { headers: { 'Content-Type': 'application/json' } });
            if (res.ok) {
                const data = await res.json();
                const list = Array.isArray(data) ? data : (data.data || []);
                if (Array.isArray(list)) {
                    localStorage.setItem('vt_classrooms', JSON.stringify({ timestamp: Date.now(), data: list }));
                    return list;
                }
            }
        }
    } catch (e) {
        console.warn('Classrooms fetch failed.', e);
    }
    return [];
}

async function loadAndIndexClassrooms() {
    const source = await fetchClassroomsFromBackend();
    // Normalize backend fields to { roomNumber, name, floor, sceneId }
    const normalizedFromApi = source.map(c => ({
        roomNumber: c.roomNumber || c.room_number || c.room || '',
        name: c.name || '',
        floor: c.floor || '',
        sceneId: c.sceneId || c.scene_id || ''
    }));
    // Generate institution defaults per provided spec and merge (avoid duplicates by roomNumber)
    const generated = generateDefaultClassrooms();
    const seen = new Set(normalizedFromApi.map(c => c.roomNumber));
    const merged = normalizedFromApi.concat(generated.filter(g => g.roomNumber && !seen.has(g.roomNumber)));

    classroomIndex = merged.map(c => {
        const idx = tourLocations.findIndex(l => l.id === c.sceneId);
        return { ...c, index: idx, icon: 'fa-door-open' };
    }).filter(c => c.index >= 0);
}

function generateDefaultClassrooms() {
    const out = [];
    // Ground Floor (G)
    out.push({ roomNumber: 'G01', name: "Principal's Cabin", floor: 'Ground Floor', sceneId: 'admin-office' });
    out.push({ roomNumber: 'G02', name: 'Admin Office', floor: 'Ground Floor', sceneId: 'admin-office' });
    out.push({ roomNumber: 'G03', name: 'NAAC Room', floor: 'Ground Floor', sceneId: 'admin-office' });
    out.push({ roomNumber: 'G05', name: 'Seminar Hall', floor: 'Ground Floor', sceneId: 'main-building' });
    out.push({ roomNumber: 'G10', name: 'Electronics Lab', floor: 'Ground Floor', sceneId: 'cs-lab' });

    // 1st Floor (100-Level)
    const odd100 = [101,103,105,107,109,111,113];
    const even100 = [102,104,106,108,110,112];
    odd100.forEach(n => out.push({ roomNumber: String(n), name: 'Classroom', floor: 'First Floor', sceneId: 'main-building' }));
    even100.forEach(n => out.push({ roomNumber: String(n), name: 'Classroom', floor: 'First Floor', sceneId: 'main-building' }));

    // 2nd Floor (200-Level)
    const odd200 = [201,203,205,207,209,211,213];
    const even200 = [202,204,206,208,210,212];
    odd200.forEach(n => out.push({ roomNumber: String(n), name: 'Classroom', floor: 'Second Floor', sceneId: 'main-building' }));
    even200.forEach(n => out.push({ roomNumber: String(n), name: 'Classroom', floor: 'Second Floor', sceneId: 'main-building' }));
    out.push({ roomNumber: '220', name: 'Computer Science Lab', floor: 'Second Floor', sceneId: 'cs-lab' });

    // 3rd Floor (300-Level)
    const odd300 = [301,303,305,307,309,311];
    const even300 = [302,304,306,308,310,312];
    odd300.forEach(n => out.push({ roomNumber: String(n), name: 'Classroom', floor: 'Third Floor', sceneId: 'main-building' }));
    even300.forEach(n => out.push({ roomNumber: String(n), name: 'Classroom', floor: 'Third Floor', sceneId: 'main-building' }));
    out.push({ roomNumber: '350', name: 'Central Library', floor: 'Third Floor', sceneId: 'library' });

    return out;
}

function setupStudentNavigator() {
    const openBtn = document.getElementById('openStudentNav');
    const modal = document.getElementById('studentNavModal');
    const closeBtn = document.getElementById('closeStudentNav');
    const input = document.getElementById('studentSearchInput');
    const results = document.getElementById('studentResults');
    const tabLocations = document.getElementById('tabLocations');
    const tabClassrooms = document.getElementById('tabClassrooms');

    if (!openBtn || !modal || !closeBtn || !input || !results) return;

    // Build search index from tourLocations with aliases
    studentIndex = tourLocations.map((loc, i) => ({
        index: i,
        id: loc.id,
        name: loc.name,
        icon: loc.icon || 'fa-location-dot',
        keywords: buildKeywords(loc)
    }));

    // Preload classrooms cache in background
    loadAndIndexClassrooms();

    openBtn.addEventListener('click', async () => {
        modal.classList.add('active');
        input.value = '';
        activeStudentTab = 'locations';
        setActiveTab(tabLocations, tabClassrooms);
        // Ensure latest classrooms loaded before user switches tab
        await loadAndIndexClassrooms();
        renderStudentResults(studentIndex, results);
        input.focus();
        trackAnalytics('student_nav_opened', {
            fromLocation: tourLocations[currentLocationIndex]?.id,
            timestamp: new Date().toISOString()
        });
    });

    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });

    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        if (activeStudentTab === 'locations') {
            const filtered = q ? studentIndex.filter(it =>
                it.name.toLowerCase().includes(q) ||
                it.id.toLowerCase().includes(q) ||
                it.keywords.some(k => k.includes(q))
            ) : studentIndex;
            renderStudentResults(filtered, results);
        } else {
            const filtered = q ? classroomIndex.filter(c =>
                (c.roomNumber || '').toLowerCase().includes(q) ||
                (c.name || '').toLowerCase().includes(q) ||
                (c.floor || '').toLowerCase().includes(q)
            ) : classroomIndex;
            renderClassroomResults(filtered, results);
        }
    });

    // Tabs switching
    if (tabLocations && tabClassrooms) {
        tabLocations.addEventListener('click', () => {
            activeStudentTab = 'locations';
            setActiveTab(tabLocations, tabClassrooms);
            input.value = '';
            renderStudentResults(studentIndex, results);
        });
        tabClassrooms.addEventListener('click', () => {
            activeStudentTab = 'classrooms';
            setActiveTab(tabClassrooms, tabLocations);
            input.value = '';
            renderClassroomResults(classroomIndex, results);
        });
    }
}

function buildKeywords(loc) {
    const id = (loc.id || '').toLowerCase();
    const name = (loc.name || '').toLowerCase();
    const keys = [id.replace(/-/g, ' '), name];
    // simple aliases
    if (id.includes('lab') || name.includes('lab')) keys.push('lab', 'laboratory');
    if (id.includes('cs') || name.includes('computer')) keys.push('cs', 'computer', 'computer science');
    if (id.includes('hod')) keys.push('hod', 'office');
    if (id.includes('library') || name.includes('library')) keys.push('books', 'reading', 'library');
    if (id.includes('caf') || name.includes('cafeteria')) keys.push('cafe', 'food', 'canteen');
    if (id.includes('ground') || name.includes('sports')) keys.push('sports', 'ground');
    if (id.includes('parking')) keys.push('parking');
    if (id.includes('class') || name.includes('class')) keys.push('class', 'classroom');
    if (id.includes('admin')) keys.push('admin', 'administration');
    return Array.from(new Set(keys.filter(Boolean)));
}

function renderStudentResults(items, container) {
    if (!items.length) {
        container.innerHTML = `<div class="student-empty">No results. Try: library, computer lab, HOD office, garden...</div>`;
        return;
    }
    container.innerHTML = items.map(it => `
        <div class="student-item" data-index="${it.index}">
            <i class="fas ${it.icon}"></i>
            <div>
                <div><strong>${it.name}</strong></div>
                <div style="font-size:12px;color:#777;">${it.id}</div>
            </div>
        </div>
    `).join('');
    container.querySelectorAll('.student-item').forEach(el => {
        el.addEventListener('click', () => {
            const idx = parseInt(el.getAttribute('data-index'), 10);
            if (!isNaN(idx)) {
                loadLocation(idx);
                trackAnalytics('student_nav_selected', {
                    targetId: tourLocations[idx]?.id,
                    targetName: tourLocations[idx]?.name,
                    method: 'student_nav',
                    timestamp: new Date().toISOString()
                });
                document.getElementById('studentNavModal').classList.remove('active');
            }
        });
    });
}

function renderClassroomResults(items, container) {
    if (!items.length) {
        container.innerHTML = `<div class="student-empty">No classroom matches. Try MB-101, CS-101, First Floor...</div>`;
        return;
    }
    container.innerHTML = items.map(c => `
        <div class="student-item" data-index="${c.index}">
            <i class="fas ${c.icon}"></i>
            <div>
                <div><strong>${c.roomNumber}</strong> - ${c.name} <span class="badge badge-floor">${c.floor}</span></div>
                <div class="meta">Scene: ${tourLocations[c.index]?.name || c.sceneId}</div>
            </div>
        </div>
    `).join('');
    container.querySelectorAll('.student-item').forEach(el => {
        el.addEventListener('click', () => {
            const idx = parseInt(el.getAttribute('data-index'), 10);
            if (!isNaN(idx)) {
                loadLocation(idx);
                trackAnalytics('student_nav_selected', {
                    targetId: tourLocations[idx]?.id,
                    targetName: tourLocations[idx]?.name,
                    method: 'student_nav_classroom',
                    timestamp: new Date().toISOString()
                });
                document.getElementById('studentNavModal').classList.remove('active');
            }
        });
    });
}

function setActiveTab(activeEl, inactiveEl) {
    if (activeEl) activeEl.classList.add('active');
    if (inactiveEl) inactiveEl.classList.remove('active');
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
