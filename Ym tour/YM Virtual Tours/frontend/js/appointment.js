// Appointment form handling
document.addEventListener('DOMContentLoaded', () => {
  initAppointmentForm();
  setMinDate();
  initCharCounter();
});

// Initialize appointment form
function initAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    await submitAppointment();
  });
}

// Set minimum date to tomorrow
function setMinDate() {
  const dateInput = document.getElementById('preferredDate');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
  }
}

// Character counter for special requests
function initCharCounter() {
  const textarea = document.getElementById('specialRequests');
  const counter = document.querySelector('.char-count');
  
  if (textarea && counter) {
    textarea.addEventListener('input', () => {
      const count = textarea.value.length;
      counter.textContent = `${count}/500`;
      
      if (count > 450) {
        counter.style.color = '#e74c3c';
      } else {
        counter.style.color = '#7f8c8d';
      }
    });
  }
}

// Form validation
function validateForm() {
  let isValid = true;
  const form = document.getElementById('appointmentForm');
  
  // Clear previous errors
  form.querySelectorAll('.error-message').forEach(el => {
    el.textContent = '';
    el.parentElement.classList.remove('error');
  });

  // Validate name
  const name = document.getElementById('visitorName');
  if (!name.value.trim()) {
    showError(name, 'Name is required');
    isValid = false;
  }

  // Validate email
  const email = document.getElementById('email');
  if (!email.value.trim()) {
    showError(email, 'Email is required');
    isValid = false;
  } else if (!isValidEmail(email.value)) {
    showError(email, 'Please enter a valid email');
    isValid = false;
  }

  // Validate phone
  const phone = document.getElementById('phone');
  if (!phone.value.trim()) {
    showError(phone, 'Phone number is required');
    isValid = false;
  }

  // Validate date
  const date = document.getElementById('preferredDate');
  if (!date.value) {
    showError(date, 'Please select a date');
    isValid = false;
  } else {
    const selectedDate = new Date(date.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate <= today) {
      showError(date, 'Date must be in the future');
      isValid = false;
    }
  }

  // Validate time
  const time = document.getElementById('preferredTime');
  if (!time.value) {
    showError(time, 'Please select a time');
    isValid = false;
  }

  // Validate tour type
  const tourType = document.getElementById('tourType');
  if (!tourType.value) {
    showError(tourType, 'Please select a tour type');
    isValid = false;
  }

  return isValid;
}

// Show error message
function showError(input, message) {
  const formGroup = input.closest('.form-group');
  const errorElement = formGroup.querySelector('.error-message');
  
  formGroup.classList.add('error');
  errorElement.textContent = message;
}

// Email validation
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Submit appointment
async function submitAppointment() {
  const form = document.getElementById('appointmentForm');
  const submitBtn = document.getElementById('submitBtn');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnLoader = submitBtn.querySelector('.btn-loader');
  const successMessage = document.getElementById('successMessage');
  const errorMessage = document.getElementById('errorMessage');

  // Show loading state
  submitBtn.disabled = true;
  btnText.style.display = 'none';
  btnLoader.style.display = 'inline-block';

  // Hide previous messages
  successMessage.style.display = 'none';
  errorMessage.style.display = 'none';

  try {
    const formData = {
      visitorName: document.getElementById('visitorName').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      preferredDate: document.getElementById('preferredDate').value,
      preferredTime: document.getElementById('preferredTime').value,
      tourType: document.getElementById('tourType').value,
      numberOfVisitors: parseInt(document.getElementById('numberOfVisitors').value) || 1,
      specialRequests: document.getElementById('specialRequests').value.trim()
    };

    const response = await api.createAppointment(formData);

    if (response.success) {
      // Show success message
      successMessage.style.display = 'flex';
      form.style.display = 'none';
      
      // Scroll to success message
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Reset form
      form.reset();
      
      // Optional: Redirect after 3 seconds
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 3000);
    }
  } catch (error) {
    console.error('Appointment submission error:', error);
    
    // Show error message
    errorMessage.style.display = 'flex';
    document.getElementById('errorText').textContent = 
      error.message || 'Failed to submit appointment. Please try again.';
    
    // Scroll to error message
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } finally {
    // Reset button state
    submitBtn.disabled = false;
    btnText.style.display = 'inline-block';
    btnLoader.style.display = 'none';
  }
}

// Reset form and show it again
function resetForm() {
  const form = document.getElementById('appointmentForm');
  const successMessage = document.getElementById('successMessage');
  const errorMessage = document.getElementById('errorMessage');
  
  form.style.display = 'block';
  successMessage.style.display = 'none';
  errorMessage.style.display = 'none';
  form.reset();
  setMinDate();
}
