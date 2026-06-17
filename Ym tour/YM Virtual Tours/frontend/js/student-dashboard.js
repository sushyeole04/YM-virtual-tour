// Student Dashboard JavaScript
let tourProgress = null;

document.addEventListener('DOMContentLoaded', async function() {
    // Check authentication
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const token = localStorage.getItem('token');
    
    if (!user || !token) {
        window.location.href = 'login.html';
        return;
    }

    // Load user info
    loadUserInfo(user);

    // Load dashboard data
    await loadDashboardData();

    // Navigation
    setupNavigation();

    // Event listeners
    document.getElementById('logoutBtn').addEventListener('click', logout);
    document.getElementById('profileForm').addEventListener('submit', saveProfile);
});

// Load user information
function loadUserInfo(user) {
    document.getElementById('userName').textContent = user.name || 'Student';
    document.getElementById('userEmail').textContent = user.email || '';
    document.getElementById('profileName').value = user.name || '';
    document.getElementById('profileEmail').value = user.email || '';
}

// Load all dashboard data
async function loadDashboardData() {
    try {
        // Load tour progress
        const response = await fetch(`${API_BASE_URL}/api/analytics/progress`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });

        if (response.ok) {
            const result = await response.json();
            tourProgress = result.data;
            updateDashboard(tourProgress);
        }
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

// Update dashboard with progress data
function updateDashboard(progress) {
    // Update stats
    document.getElementById('visitedCount').textContent = progress.visitedLocations.length;
    document.getElementById('totalTime').textContent = formatDuration(progress.totalDuration);
    document.getElementById('completionPercent').textContent = progress.completionPercentage + '%';
    document.getElementById('bookmarkCount').textContent = progress.bookmarkedLocations.length;

    // Update progress bar
    document.getElementById('progressPercent').textContent = progress.completionPercentage + '%';
    document.getElementById('progressFill').style.width = progress.completionPercentage + '%';
    document.getElementById('visitedLocations').textContent = progress.visitedLocations.length;

    // Update visited locations
    updateVisitedLocations(progress.visitedLocations);

    // Update bookmarks
    updateBookmarks(progress.bookmarkedLocations);

    // Update recent activity
    updateRecentActivity(progress);
}

// Update visited locations list
function updateVisitedLocations(locations) {
    const container = document.getElementById('visitedLocationsList');
    container.innerHTML = '';

    if (locations.length === 0) {
        container.innerHTML = '<p class="text-muted">Start exploring the virtual tour to see your progress!</p>';
        return;
    }

    locations.forEach(location => {
        const card = document.createElement('div');
        card.className = 'location-card';
        card.innerHTML = `
            <div class="location-image">
                <i class="fas fa-${getLocationIcon(location.locationId)}"></i>
            </div>
            <div class="location-content">
                <h4>${location.locationName}</h4>
                <div class="location-meta">
                    <span><i class="fas fa-eye"></i> ${location.visitCount} visits</span>
                    <span><i class="fas fa-clock"></i> ${formatDate(location.lastVisited)}</span>
                </div>
                <div class="location-actions">
                    <button class="btn-icon" onclick="visitLocation('${location.locationId}')">
                        <i class="fas fa-play"></i> Visit
                    </button>
                    <button class="btn-icon" onclick="toggleBookmark('${location.locationId}', '${location.locationName}')">
                        <i class="fas fa-bookmark"></i>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Update bookmarks list
function updateBookmarks(bookmarks) {
    const container = document.getElementById('bookmarksList');
    container.innerHTML = '';

    if (bookmarks.length === 0) {
        container.innerHTML = '<p class="text-muted">No bookmarks yet. Explore the virtual tour and bookmark your favorite locations!</p>';
        return;
    }

    bookmarks.forEach(bookmark => {
        const card = document.createElement('div');
        card.className = 'location-card';
        card.innerHTML = `
            <div class="location-image">
                <i class="fas fa-${getLocationIcon(bookmark.locationId)}"></i>
            </div>
            <div class="location-content">
                <h4>${bookmark.locationName}</h4>
                <div class="location-meta">
                    <span><i class="fas fa-bookmark"></i> Bookmarked</span>
                    <span><i class="fas fa-clock"></i> ${formatDate(bookmark.bookmarkedAt)}</span>
                </div>
                <div class="location-actions">
                    <button class="btn-icon" onclick="visitLocation('${bookmark.locationId}')">
                        <i class="fas fa-play"></i> Visit
                    </button>
                    <button class="btn-icon" onclick="removeBookmark('${bookmark.locationId}')">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Update recent activity
function updateRecentActivity(progress) {
    const container = document.getElementById('activityList');
    container.innerHTML = '';

    const activities = [];

    // Add recent visits
    if (progress.visitedLocations.length > 0) {
        const recentVisits = progress.visitedLocations
            .sort((a, b) => new Date(b.lastVisited) - new Date(a.lastVisited))
            .slice(0, 5);

        recentVisits.forEach(visit => {
            activities.push({
                icon: 'fa-map-marker-alt',
                title: `Visited ${visit.locationName}`,
                time: formatDate(visit.lastVisited),
                timestamp: new Date(visit.lastVisited)
            });
        });
    }

    // Add recent bookmarks
    if (progress.bookmarkedLocations.length > 0) {
        const recentBookmarks = progress.bookmarkedLocations
            .sort((a, b) => new Date(b.bookmarkedAt) - new Date(a.bookmarkedAt))
            .slice(0, 3);

        recentBookmarks.forEach(bookmark => {
            activities.push({
                icon: 'fa-bookmark',
                title: `Bookmarked ${bookmark.locationName}`,
                time: formatDate(bookmark.bookmarkedAt),
                timestamp: new Date(bookmark.bookmarkedAt)
            });
        });
    }

    // Sort by timestamp
    activities.sort((a, b) => b.timestamp - a.timestamp);

    if (activities.length === 0) {
        container.innerHTML = '<p class="text-muted">No recent activity</p>';
        return;
    }

    activities.slice(0, 5).forEach(activity => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div class="activity-icon">
                <i class="fas ${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <h5>${activity.title}</h5>
                <p>${activity.time}</p>
            </div>
        `;
        container.appendChild(item);
    });
}

// Visit location
function visitLocation(locationId) {
    // Store location to visit
    sessionStorage.setItem('visitLocationId', locationId);
    window.location.href = 'virtual-tour.html';
}

// Toggle bookmark
async function toggleBookmark(locationId, locationName) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/analytics/bookmark`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ locationId, locationName })
        });

        if (response.ok) {
            await loadDashboardData();
            showNotification('Location bookmarked successfully!');
        }
    } catch (error) {
        console.error('Error bookmarking location:', error);
        showNotification('Failed to bookmark location', 'error');
    }
}

// Remove bookmark
async function removeBookmark(locationId) {
    if (!confirm('Remove this bookmark?')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/api/analytics/bookmark/${locationId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });

        if (response.ok) {
            await loadDashboardData();
            showNotification('Bookmark removed successfully!');
        }
    } catch (error) {
        console.error('Error removing bookmark:', error);
        showNotification('Failed to remove bookmark', 'error');
    }
}

// Save profile
async function saveProfile(e) {
    e.preventDefault();
    
    const name = document.getElementById('profileName').value;
    const programInterest = document.getElementById('programInterest').value;

    try {
        // Update user profile via API
        const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ name, programInterest })
        });

        if (response.ok) {
            const result = await response.json();
            localStorage.setItem('user', JSON.stringify(result.data.user));
            loadUserInfo(result.data.user);
            showNotification('Profile updated successfully!');
        }
    } catch (error) {
        console.error('Error saving profile:', error);
        showNotification('Failed to update profile', 'error');
    }
}

// Setup navigation
function setupNavigation() {
    const navItems = document.querySelectorAll('.dashboard-nav .nav-item');
    const sections = document.querySelectorAll('.dashboard-section');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const sectionId = this.getAttribute('data-section');
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding section
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
        });
    });
}

// Helper functions
function getLocationIcon(locationId) {
    const icons = {
        'main-building': 'building',
        'library': 'book',
        'computer-lab': 'laptop',
        'science-lab': 'flask',
        'auditorium': 'theater-masks',
        'sports-ground': 'running',
        'cafeteria': 'utensils',
        'garden': 'tree'
    };
    return icons[locationId] || 'map-marker-alt';
}

function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
        return `${minutes}m`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString();
}

function showNotification(message, type = 'success') {
    // Simple notification - replace with better UI
    alert(message);
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    }
}
