// API Configuration
// PHP Backend URL (Update this path based on your XAMPP setup)
const API_BASE_URL = 'http://localhost:8080/ym-college-tour/php-backend';

// Alternative: Node.js Backend (comment out PHP and uncomment this)
// const API_BASE_URL = 'http://localhost:5000';

const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  ENDPOINTS: {
    // Auth
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    VERIFY_OTP: '/api/auth/verify-otp',
    LOGOUT: '/api/auth/logout',
    
    // Analytics
    TRACK: '/api/analytics/track',
    DASHBOARD: '/api/analytics/dashboard',
    PROGRESS: '/api/analytics/progress',
    CHATBOT: '/api/analytics/chatbot',
    BOOKMARK: '/api/analytics/bookmark',

    // Classrooms
    CLASSROOMS: '/api/classrooms',
    
    // Appointments
    APPOINTMENTS: '/api/appointments',
    APPOINTMENT_STATS: '/api/appointments/stats',
    
    // Public endpoints
    PUBLIC_BLOGS: '/api/public/blogs',
    PUBLIC_TESTIMONIALS: '/api/public/testimonials',
    PUBLIC_HIGHLIGHTS: '/api/public/highlights',
    
    // Admin endpoints
    BLOGS: '/api/blogs',
    TESTIMONIALS: '/api/testimonials',
    HIGHLIGHTS: '/api/highlights'
  }
};

// Local Storage Keys
const STORAGE_KEYS = {
  TOKEN: 'vt_auth_token',
  USER: 'vt_user_data'
};

// Helper function to get full API URL
function getApiUrl(endpoint) {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
}

// Helper function to get auth token
function getAuthToken() {
  return localStorage.getItem(STORAGE_KEYS.TOKEN);
}

// Helper function to set auth token
function setAuthToken(token) {
  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
}

// Helper function to remove auth token
function removeAuthToken() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
}

// Helper function to get user data
function getUserData() {
  const userData = localStorage.getItem(STORAGE_KEYS.USER);
  return userData ? JSON.parse(userData) : null;
}

// Helper function to set user data
function setUserData(user) {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

// Check if user is authenticated
function isAuthenticated() {
  return !!getAuthToken();
}

// Check if user is admin
function isAdmin() {
  const user = getUserData();
  return user && user.role === 'admin';
}
