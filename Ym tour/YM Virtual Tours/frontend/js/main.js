// Main JavaScript for homepage
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  loadHighlights();
  loadTestimonials();
});

// Navigation functionality
function initNavigation() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Close menu when clicking on a link
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      navMenu?.classList.remove('active');
    });
  });
}

// Load campus highlights
async function loadHighlights() {
  const container = document.getElementById('highlights-container');
  
  if (!container) return;

  try {
    const response = await api.getPublicHighlights({ limit: 6 });
    
    if (response.success && response.data.highlights.length > 0) {
      container.innerHTML = response.data.highlights.map(highlight => `
        <div class="highlight-card">
          <div class="highlight-image">
            <img src="${highlight.images && highlight.images.length > 0 ? highlight.images[0].url : '/images/default-highlight.jpg'}" 
                 alt="${highlight.title}"
                 onerror="this.src='/images/default-highlight.jpg'">
            <span class="highlight-category">${formatCategory(highlight.category)}</span>
          </div>
          <div class="highlight-content">
            <h3>${highlight.title}</h3>
            <p>${highlight.description.substring(0, 120)}...</p>
            ${highlight.features && highlight.features.length > 0 ? `
              <div class="highlight-features">
                ${highlight.features.slice(0, 3).map(feature => `
                  <span class="feature-tag"><i class="fas fa-check"></i> ${feature}</span>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `).join('');
    } else {
      container.innerHTML = '<p class="no-data">No highlights available at the moment.</p>';
    }
  } catch (error) {
    console.warn('Highlights not available:', error.message);
    container.innerHTML = '<p class="no-data">No highlights available at the moment.</p>';
  }
}

// Load testimonials
async function loadTestimonials() {
  const container = document.getElementById('testimonials-container');
  
  if (!container) return;

  try {
    const response = await api.getPublicTestimonials({ featured: true, limit: 6 });
    
    if (response.success && response.data.testimonials.length > 0) {
      container.innerHTML = response.data.testimonials.map(testimonial => `
        <div class="testimonial-card">
          <div class="testimonial-header">
            <img src="${testimonial.avatar || '/images/default-avatar.jpg'}" 
                 alt="${testimonial.studentName}"
                 class="testimonial-avatar"
                 onerror="this.src='/images/default-avatar.jpg'">
            <div class="testimonial-info">
              <h4>${testimonial.studentName}</h4>
              <p>${testimonial.program}</p>
              <p class="graduation-year">Class of ${testimonial.graduationYear}</p>
            </div>
          </div>
          <div class="testimonial-rating">
            ${generateStars(testimonial.rating)}
          </div>
          <div class="testimonial-content">
            <p>"${testimonial.content}"</p>
          </div>
          ${testimonial.position && testimonial.company ? `
            <div class="testimonial-footer">
              <small>${testimonial.position} at ${testimonial.company}</small>
            </div>
          ` : ''}
        </div>
      `).join('');
    } else {
      container.innerHTML = '<p class="no-data">No testimonials available at the moment.</p>';
    }
  } catch (error) {
    console.warn('Testimonials not available:', error.message);
    container.innerHTML = '<p class="no-data">No testimonials available at the moment.</p>';
  }
}

// Helper function to format category
function formatCategory(category) {
  return category
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Helper function to generate star rating
function generateStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<i class="fas fa-star"></i>';
    } else {
      stars += '<i class="far fa-star"></i>';
    }
  }
  return stars;
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
