// Dashboard functionality
let currentPage = 1;

document.addEventListener('DOMContentLoaded', () => {
  loadDashboardStats();
  loadRecentAppointments();
});

async function loadDashboardStats() {
  try {
    const statsResponse = await api.getAppointmentStats();
    
    if (statsResponse.success) {
      const stats = statsResponse.data;
      
      document.getElementById('totalAppointments').textContent = stats.total || 0;
      document.getElementById('upcomingAppointments').textContent = stats.upcoming || 0;
      
      // Parse status counts
      const statusCounts = {};
      stats.byStatus.forEach(item => {
        statusCounts[item._id] = item.count;
      });
      
      document.getElementById('pendingAppointments').textContent = statusCounts.pending || 0;
      document.getElementById('confirmedAppointments').textContent = statusCounts.confirmed || 0;
    }
  } catch (error) {
    console.error('Error loading stats:', error);
  }

  // Load blog count
  try {
    const blogsResponse = await api.getPublicBlogs({ limit: 1 });
    if (blogsResponse.success) {
      document.getElementById('totalBlogs').textContent = blogsResponse.data.pagination.total || 0;
    }
  } catch (error) {
    console.error('Error loading blog count:', error);
  }
}

async function loadRecentAppointments() {
  const tbody = document.getElementById('recentAppointments');
  
  try {
    const response = await api.getAppointments({ page: 1, limit: 5 });
    
    if (response.success && response.data.appointments.length > 0) {
      tbody.innerHTML = response.data.appointments.map(apt => `
        <tr>
          <td>${apt.visitorName}</td>
          <td>${apt.email}</td>
          <td>${formatDate(apt.preferredDate)}</td>
          <td>${formatTime(apt.preferredTime)}</td>
          <td>${formatTourType(apt.tourType)}</td>
          <td><span class="status-badge status-${apt.status}">${apt.status}</span></td>
          <td>
            <button onclick="viewAppointment('${apt._id}')" class="btn btn-primary btn-sm">
              <i class="fas fa-eye"></i>
            </button>
          </td>
        </tr>
      `).join('');
    } else {
      tbody.innerHTML = '<tr><td colspan="7" class="no-data">No appointments found</td></tr>';
    }
  } catch (error) {
    console.error('Error loading appointments:', error);
    tbody.innerHTML = '<tr><td colspan="7" class="error-message">Failed to load appointments</td></tr>';
  }
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function formatTime(time) {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
}

function formatTourType(type) {
  return type.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
}

function viewAppointment(id) {
  window.location.href = `appointments.html?id=${id}`;
}
