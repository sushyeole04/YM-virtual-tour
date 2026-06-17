// Analytics Dashboard JavaScript
let visitorTrendsChart, deviceChart, locationsChart, chatbotChart;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', async function() {
    // Check authentication
    if (!checkAuth()) {
        window.location.href = 'login.html';
        return;
    }

    // Load initial data
    await loadDashboardData();

    // Event listeners
    document.getElementById('refreshData').addEventListener('click', loadDashboardData);
    document.getElementById('dateRange').addEventListener('change', loadDashboardData);
    document.getElementById('exportQueries').addEventListener('click', exportQueries);
    document.getElementById('exportLocations').addEventListener('click', exportLocations);
    document.getElementById('logoutBtn').addEventListener('click', logout);

    // Auto-refresh every 5 minutes
    setInterval(loadDashboardData, 300000);
});

// Load all dashboard data
async function loadDashboardData() {
    showLoading();
    
    try {
        const dateRange = document.getElementById('dateRange').value;
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - parseInt(dateRange));

        const response = await fetch(`${API_BASE_URL}/api/analytics/dashboard?startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch analytics data');
        }

        const result = await response.json();
        const data = result.data;

        // Update stats cards
        updateStatsCards(data);

        // Update charts
        updateVisitorTrendsChart(data.dailyTrends);
        updateDeviceChart(data.visitors);
        updateLocationsChart(data.popularLocations);
        updateChatbotChart(data.chatbot.categories);

        // Update tables
        await updateQueriesTable();
        updateLocationsTable(data.popularLocations);

        hideLoading();
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showError('Failed to load analytics data. Please try again.');
        hideLoading();
    }
}

// Update stats cards
function updateStatsCards(data) {
    // Total visitors
    document.getElementById('totalVisitors').textContent = 
        data.visitors.totalVisitors.toLocaleString();
    
    // Average duration (convert seconds to minutes)
    const avgMinutes = Math.round(data.duration.avgDuration / 60);
    document.getElementById('avgDuration').textContent = `${avgMinutes}m`;
    
    // Apply clicks
    document.getElementById('applyClicks').textContent = 
        data.applyClicks.toLocaleString();
    
    // Calculate changes (mock data for now - implement actual comparison)
    document.getElementById('visitorChange').textContent = '+12%';
    document.getElementById('durationChange').textContent = '+8%';
    document.getElementById('applyChange').textContent = '+15%';
}

// Update visitor trends chart
function updateVisitorTrendsChart(trendsData) {
    const ctx = document.getElementById('visitorTrendsChart').getContext('2d');
    
    if (visitorTrendsChart) {
        visitorTrendsChart.destroy();
    }

    const labels = trendsData.map(d => {
        const date = new Date(d.date);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });
    
    const visitors = trendsData.map(d => d.visitors);
    const uniqueVisitors = trendsData.map(d => d.uniqueVisitors);

    visitorTrendsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Total Visitors',
                    data: visitors,
                    borderColor: 'rgb(102, 126, 234)',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Unique Visitors',
                    data: uniqueVisitors,
                    borderColor: 'rgb(118, 75, 162)',
                    backgroundColor: 'rgba(118, 75, 162, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

// Update device breakdown chart
function updateDeviceChart(visitorData) {
    const ctx = document.getElementById('deviceChart').getContext('2d');
    
    if (deviceChart) {
        deviceChart.destroy();
    }

    // Mock device data - replace with actual data from backend
    const deviceData = {
        desktop: Math.floor(visitorData.totalVisitors * 0.6),
        mobile: Math.floor(visitorData.totalVisitors * 0.3),
        tablet: Math.floor(visitorData.totalVisitors * 0.1)
    };

    deviceChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Desktop', 'Mobile', 'Tablet'],
            datasets: [{
                data: [deviceData.desktop, deviceData.mobile, deviceData.tablet],
                backgroundColor: [
                    'rgb(102, 126, 234)',
                    'rgb(240, 147, 251)',
                    'rgb(79, 172, 254)'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                }
            }
        }
    });
}

// Update locations chart
function updateLocationsChart(locationsData) {
    const ctx = document.getElementById('locationsChart').getContext('2d');
    
    if (locationsChart) {
        locationsChart.destroy();
    }

    const labels = locationsData.map(l => l.locationName || l.locationId);
    const visits = locationsData.map(l => l.visitCount);
    const uniqueVisitors = locationsData.map(l => l.uniqueVisitors);

    locationsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Total Visits',
                    data: visits,
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: 'rgb(102, 126, 234)',
                    borderWidth: 1
                },
                {
                    label: 'Unique Visitors',
                    data: uniqueVisitors,
                    backgroundColor: 'rgba(240, 147, 251, 0.8)',
                    borderColor: 'rgb(240, 147, 251)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

// Update chatbot categories chart
function updateChatbotChart(categoriesData) {
    const ctx = document.getElementById('chatbotChart').getContext('2d');
    
    if (chatbotChart) {
        chatbotChart.destroy();
    }

    const labels = categoriesData.map(c => c._id || 'Unknown');
    const counts = categoriesData.map(c => c.count);

    const colors = [
        'rgb(102, 126, 234)',
        'rgb(240, 147, 251)',
        'rgb(79, 172, 254)',
        'rgb(250, 112, 154)',
        'rgb(254, 225, 64)',
        'rgb(118, 75, 162)'
    ];

    chatbotChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: counts,
                backgroundColor: colors.slice(0, labels.length),
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                }
            }
        }
    });
}

// Update queries table
async function updateQueriesTable() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/analytics/queries?limit=10`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch queries');
        }

        const result = await response.json();
        const queries = result.data;

        const tbody = document.getElementById('queriesTableBody');
        tbody.innerHTML = '';

        if (queries.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">No data available</td></tr>';
            return;
        }

        queries.forEach((query, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${escapeHtml(query._id)}</td>
                <td><span class="badge badge-${getCategoryColor(query.category)}">${query.category || 'Unknown'}</span></td>
                <td>${query.count}</td>
                <td><span class="trend-up"><i class="fas fa-arrow-up"></i></span></td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Error updating queries table:', error);
    }
}

// Update locations table
function updateLocationsTable(locationsData) {
    const tbody = document.getElementById('locationsTableBody');
    tbody.innerHTML = '';

    if (locationsData.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">No data available</td></tr>';
        return;
    }

    locationsData.forEach((location, index) => {
        const popularity = Math.round((location.visitCount / locationsData[0].visitCount) * 100);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${location.locationName || location.locationId}</strong></td>
            <td>${location.visitCount.toLocaleString()}</td>
            <td>${location.uniqueVisitors.toLocaleString()}</td>
            <td>2m 30s</td>
            <td>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${popularity}%"></div>
                </div>
                <span class="progress-text">${popularity}%</span>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Export queries to CSV
function exportQueries() {
    const table = document.getElementById('queriesTableBody');
    const rows = table.querySelectorAll('tr');
    
    let csv = 'Rank,Query,Category,Count\n';
    
    rows.forEach(row => {
        const cols = row.querySelectorAll('td');
        if (cols.length > 1) {
            csv += `${cols[0].textContent},${cols[1].textContent},${cols[2].textContent},${cols[3].textContent}\n`;
        }
    });
    
    downloadCSV(csv, 'chatbot-queries.csv');
}

// Export locations to CSV
function exportLocations() {
    const table = document.getElementById('locationsTableBody');
    const rows = table.querySelectorAll('tr');
    
    let csv = 'Rank,Location,Total Visits,Unique Visitors,Avg Time,Popularity\n';
    
    rows.forEach(row => {
        const cols = row.querySelectorAll('td');
        if (cols.length > 1) {
            csv += `${cols[0].textContent},${cols[1].textContent},${cols[2].textContent},${cols[3].textContent},${cols[4].textContent},${cols[5].querySelector('.progress-text').textContent}\n`;
        }
    });
    
    downloadCSV(csv, 'location-visits.csv');
}

// Helper function to download CSV
function downloadCSV(csv, filename) {
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', filename);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Helper functions
function getCategoryColor(category) {
    const colors = {
        'courses': 'primary',
        'admission': 'success',
        'facilities': 'info',
        'contact': 'warning',
        'fees': 'danger',
        'scholarship': 'purple',
        'placements': 'teal',
        'hostel': 'orange',
        'library': 'blue',
        'sports': 'green',
        'events': 'pink',
        'location': 'indigo'
    };
    return colors[category] || 'secondary';
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showLoading() {
    // Add loading overlay
    const overlay = document.createElement('div');
    overlay.id = 'loadingOverlay';
    overlay.innerHTML = '<div class="spinner"></div>';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:9999;';
    document.body.appendChild(overlay);
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.remove();
    }
}

function showError(message) {
    alert(message); // Replace with better notification system
}

function checkAuth() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    return token && user && user.role === 'admin';
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    }
}
