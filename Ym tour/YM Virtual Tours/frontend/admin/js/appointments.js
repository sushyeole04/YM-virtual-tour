// Appointments Management
let currentFilters = {};

document.addEventListener('DOMContentLoaded', () => {
  loadAppointments();
});

async function loadAppointments(page = 1) {
  const tbody = document.getElementById('appointmentsTable');
  
  try {
    const params = {
      page,
      limit: 10,
      ...currentFilters
    };
    
    const response = await api.getAppointments(params);
    
    if (response.success && response.data.appointments.length > 0) {
      tbody.innerHTML = response.data.appointments.map(apt => `
        <tr>
          <td>${apt.visitorName}</td>
          <td>
            <div>${apt.email}</div>
            <small>${apt.phone}</small>
          </td>
          <td>
            <div>${formatDate(apt.preferredDate)}</div>
            <small>${formatTime(apt.preferredTime)}</small>
          </td>
          <td>${formatTourType(apt.tourType)}</td>
          <td>${apt.numberOfVisitors || 1}</td>
          <td><span class="status-badge status-${apt.status}">${apt.status}</span></td>
          <td class="action-buttons">
            <button onclick="viewDetails('${apt._id}')" class="btn btn-primary btn-sm" title="View">
              <i class="fas fa-eye"></i>
            </button>
            ${apt.status === 'pending' ? `
              <button onclick="updateStatus('${apt._id}', 'confirmed')" class="btn btn-success btn-sm" title="Confirm">
                <i class="fas fa-check"></i>
              </button>
            ` : ''}
            <button onclick="deleteAppointment('${apt._id}')" class="btn btn-danger btn-sm" title="Cancel">
              <i class="fas fa-times"></i>
            </button>
          </td>
        </tr>
      `).join('');
      
      renderPagination(response.data.pagination);
    } else {
      tbody.innerHTML = '<tr><td colspan="7" class="no-data">No appointments found</td></tr>';
    }
  } catch (error) {
    console.error('Error loading appointments:', error);
    tbody.innerHTML = '<tr><td colspan="7" class="error-message">Failed to load appointments</td></tr>';
  }
}

function filterAppointments() {
  const status = document.getElementById('statusFilter').value;
  const tourType = document.getElementById('tourTypeFilter').value;
  
  currentFilters = {};
  if (status) currentFilters.status = status;
  if (tourType) currentFilters.tourType = tourType;
  
  loadAppointments(1);
}

async function updateStatus(id, status) {
  try {
    const response = await api.updateAppointment(id, { status });
    
    if (response.success) {
      alert('Appointment status updated successfully');
      loadAppointments();
    }
  } catch (error) {
    console.error('Error updating status:', error);
    alert('Failed to update status');
  }
}

async function deleteAppointment(id) {
  if (!confirm('Are you sure you want to cancel this appointment?')) return;
  
  try {
    const response = await api.deleteAppointment(id);
    
    if (response.success) {
      alert('Appointment cancelled successfully');
      loadAppointments();
    }
  } catch (error) {
    console.error('Error deleting appointment:', error);
    alert('Failed to cancel appointment');
  }
}

async function viewDetails(id) {
  try {
    const response = await api.getAppointment(id);
    
    if (response.success) {
      const apt = response.data.appointment;
      const modal = document.getElementById('appointmentModal');
      const details = document.getElementById('appointmentDetails');
      
      details.innerHTML = `
        <ul class="detail-list">
          <li><span class="detail-label">Visitor Name:</span><span class="detail-value">${apt.visitorName}</span></li>
          <li><span class="detail-label">Email:</span><span class="detail-value">${apt.email}</span></li>
          <li><span class="detail-label">Phone:</span><span class="detail-value">${apt.phone}</span></li>
          <li><span class="detail-label">Date:</span><span class="detail-value">${formatDate(apt.preferredDate)}</span></li>
          <li><span class="detail-label">Time:</span><span class="detail-value">${formatTime(apt.preferredTime)}</span></li>
          <li><span class="detail-label">Tour Type:</span><span class="detail-value">${formatTourType(apt.tourType)}</span></li>
          <li><span class="detail-label">Number of Visitors:</span><span class="detail-value">${apt.numberOfVisitors || 1}</span></li>
          <li><span class="detail-label">Status:</span><span class="detail-value"><span class="status-badge status-${apt.status}">${apt.status}</span></span></li>
          ${apt.specialRequests ? `<li><span class="detail-label">Special Requests:</span><span class="detail-value">${apt.specialRequests}</span></li>` : ''}
        </ul>
      `;
      
      modal.classList.add('active');
    }
  } catch (error) {
    console.error('Error loading details:', error);
    alert('Failed to load appointment details');
  }
}

function closeModal() {
  document.getElementById('appointmentModal').classList.remove('active');
}

function renderPagination(pagination) {
  const container = document.getElementById('pagination');
  const { page, pages } = pagination;
  
  let html = '';
  
  if (pages > 1) {
    html += `<button ${page === 1 ? 'disabled' : ''} onclick="loadAppointments(${page - 1})">Previous</button>`;
    
    for (let i = 1; i <= pages; i++) {
      html += `<button class="${i === page ? 'active' : ''}" onclick="loadAppointments(${i})">${i}</button>`;
    }
    
    html += `<button ${page === pages ? 'disabled' : ''} onclick="loadAppointments(${page + 1})">Next</button>`;
  }
  
  container.innerHTML = html;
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
