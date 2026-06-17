// API Service Layer
class APIService {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = getAuthToken();

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };

    // Add authorization header if token exists
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      
      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Server returned non-JSON response');
      }
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error.message || error);
      throw error;
    }
  }

  // GET request
  async get(endpoint, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    
    return this.request(url, {
      method: 'GET'
    });
  }

  // POST request
  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // PUT request
  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  // DELETE request
  async delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE'
    });
  }

  // PATCH request
  async patch(endpoint, data) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data)
    });
  }

  // Authentication methods
  async login(credentials) {
    const response = await this.post(API_CONFIG.ENDPOINTS.LOGIN, credentials);
    if (response.success && response.data.token) {
      setAuthToken(response.data.token);
      setUserData(response.data.user);
    }
    return response;
  }

  async register(userData) {
    const response = await this.post(API_CONFIG.ENDPOINTS.REGISTER, userData);
    if (response.success && response.data.token) {
      setAuthToken(response.data.token);
      setUserData(response.data.user);
    }
    return response;
  }

  async logout() {
    try {
      await this.post(API_CONFIG.ENDPOINTS.LOGOUT);
    } finally {
      removeAuthToken();
    }
  }

  async verifyToken() {
    return this.get(API_CONFIG.ENDPOINTS.VERIFY);
  }

  // Appointment methods
  async createAppointment(appointmentData) {
    return this.post(API_CONFIG.ENDPOINTS.APPOINTMENTS, appointmentData);
  }

  async getAppointments(params = {}) {
    return this.get(API_CONFIG.ENDPOINTS.APPOINTMENTS, params);
  }

  async getAppointment(id) {
    return this.get(`${API_CONFIG.ENDPOINTS.APPOINTMENTS}/${id}`);
  }

  async updateAppointment(id, data) {
    return this.put(`${API_CONFIG.ENDPOINTS.APPOINTMENTS}/${id}`, data);
  }

  async deleteAppointment(id) {
    return this.delete(`${API_CONFIG.ENDPOINTS.APPOINTMENTS}/${id}`);
  }

  async getAppointmentStats() {
    return this.get(API_CONFIG.ENDPOINTS.APPOINTMENT_STATS);
  }

  // Public content methods
  async getPublicBlogs(params = {}) {
    return this.get(API_CONFIG.ENDPOINTS.PUBLIC_BLOGS, params);
  }

  async getPublicTestimonials(params = {}) {
    return this.get(API_CONFIG.ENDPOINTS.PUBLIC_TESTIMONIALS, params);
  }

  async getPublicHighlights(params = {}) {
    return this.get(API_CONFIG.ENDPOINTS.PUBLIC_HIGHLIGHTS, params);
  }

  async getBlog(identifier) {
    return this.get(`${API_CONFIG.ENDPOINTS.BLOGS}/${identifier}`);
  }

  // Admin Blog methods
  async getAllBlogs(params = {}) {
    return this.get(API_CONFIG.ENDPOINTS.BLOGS, params);
  }

  async createBlog(blogData) {
    return this.post(API_CONFIG.ENDPOINTS.BLOGS, blogData);
  }

  async updateBlog(id, blogData) {
    return this.put(`${API_CONFIG.ENDPOINTS.BLOGS}/${id}`, blogData);
  }

  async deleteBlog(id) {
    return this.delete(`${API_CONFIG.ENDPOINTS.BLOGS}/${id}`);
  }

  // Admin Testimonial methods
  async getAllTestimonials(params = {}) {
    return this.get(API_CONFIG.ENDPOINTS.TESTIMONIALS, params);
  }

  async createTestimonial(testimonialData) {
    return this.post(API_CONFIG.ENDPOINTS.TESTIMONIALS, testimonialData);
  }

  async updateTestimonial(id, testimonialData) {
    return this.put(`${API_CONFIG.ENDPOINTS.TESTIMONIALS}/${id}`, testimonialData);
  }

  async deleteTestimonial(id) {
    return this.delete(`${API_CONFIG.ENDPOINTS.TESTIMONIALS}/${id}`);
  }

  async approveTestimonial(id, isApproved) {
    return this.patch(`${API_CONFIG.ENDPOINTS.TESTIMONIALS}/${id}/approve`, { isApproved });
  }

  // Admin Highlight methods
  async getAllHighlights(params = {}) {
    return this.get(API_CONFIG.ENDPOINTS.HIGHLIGHTS, params);
  }

  async createHighlight(highlightData) {
    return this.post(API_CONFIG.ENDPOINTS.HIGHLIGHTS, highlightData);
  }

  async updateHighlight(id, highlightData) {
    return this.put(`${API_CONFIG.ENDPOINTS.HIGHLIGHTS}/${id}`, highlightData);
  }

  async deleteHighlight(id) {
    return this.delete(`${API_CONFIG.ENDPOINTS.HIGHLIGHTS}/${id}`);
  }
}

// Create global API instance
const api = new APIService();
