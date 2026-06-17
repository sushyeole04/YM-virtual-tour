// Student Voice Page JavaScript
let allTestimonials = [];
let filteredTestimonials = [];
let currentFilter = 'all';
let currentProgram = null;
let displayedCount = 6;

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initFilters();
    loadTestimonials();
    loadFeaturedQuote();
    initReviewForm();
    initWriteReviewButton();
    initTheme();
});

// Theme Toggle
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeIcon.className = savedTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeIcon.className = newTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        });
    }
}

// Show Review Form
function showReviewForm() {
    const form = document.getElementById('inlineReviewForm');
    if (form) {
        form.style.display = 'block';
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Close Review Form
function closeInlineReviewForm() {
    const form = document.getElementById('inlineReviewForm');
    if (form) {
        form.style.display = 'none';
    }
}

function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
}

function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const filter = button.dataset.filter;
            const program = button.dataset.program;
            if (filter) {
                currentFilter = filter;
                currentProgram = null;
            } else if (program) {
                currentFilter = 'program';
                currentProgram = program;
            }
            displayedCount = 6;
            applyFilters();
        });
    });
}

async function loadTestimonials() {
    const container = document.getElementById('testimonialsGrid');
    const totalCount = document.getElementById('totalTestimonials');
    try {
        const response = await api.getPublicTestimonials({ limit: 100 });
        if (response.success && response.data.testimonials.length > 0) {
            allTestimonials = response.data.testimonials;
            filteredTestimonials = allTestimonials;
            if (totalCount) totalCount.textContent = allTestimonials.length;
            displayTestimonials();
        } else {
            loadSampleTestimonials();
        }
    } catch (error) {
        console.error('Error loading testimonials:', error);
        console.log('Loading sample testimonials as fallback...');
        loadSampleTestimonials();
    }
}

function loadSampleTestimonials() {
    const container = document.getElementById('testimonialsGrid');
    const totalCount = document.getElementById('totalTestimonials');
    
    // Sample testimonials data
    allTestimonials = [
        {
            id: 1,
            studentName: "Priya Sharma",
            program: "Computer Science",
            graduationYear: 2023,
            rating: 5,
            content: "YM College has been an incredible journey for me. The faculty is supportive, the infrastructure is excellent, and the opportunities for growth are endless. I'm grateful for the education and experiences I received here.",
            featured: true,
            avatar: null
        },
        {
            id: 2,
            studentName: "Rahul Deshmukh",
            program: "Commerce",
            graduationYear: 2024,
            rating: 5,
            content: "The Commerce department at YM College is outstanding. The practical approach to learning and industry exposure helped me secure a great placement. Highly recommend this college!",
            featured: true,
            avatar: null
        },
        {
            id: 3,
            studentName: "Sneha Patil",
            program: "Microbiology",
            graduationYear: 2022,
            rating: 5,
            content: "The research facilities and lab equipment are top-notch. My professors encouraged me to pursue research, and I published my first paper during my final year. Thank you YM College!",
            featured: false,
            avatar: null
        },
        {
            id: 4,
            studentName: "Amit Kulkarni",
            program: "Physics",
            graduationYear: 2023,
            rating: 4,
            content: "Great college with excellent faculty. The physics department has state-of-the-art labs and the professors are always ready to help. Campus life is vibrant and engaging.",
            featured: false,
            avatar: null
        },
        {
            id: 5,
            studentName: "Anjali Mehta",
            program: "Arts",
            graduationYear: 2024,
            rating: 5,
            content: "The Arts department offers a perfect blend of traditional and modern subjects. The cultural activities and events helped me develop my personality and confidence.",
            featured: false,
            avatar: null
        },
        {
            id: 6,
            studentName: "Vikram Joshi",
            program: "Chemistry",
            graduationYear: 2022,
            rating: 5,
            content: "Excellent infrastructure and dedicated faculty. The chemistry labs are well-equipped and the practical sessions were very informative. I'm now pursuing my PhD thanks to the foundation I built here.",
            featured: false,
            avatar: null
        }
    ];
    
    filteredTestimonials = allTestimonials;
    if (totalCount) totalCount.textContent = allTestimonials.length;
    displayTestimonials();
}

function applyFilters() {
    if (currentFilter === 'all') {
        filteredTestimonials = allTestimonials;
    } else if (currentFilter === 'featured') {
        filteredTestimonials = allTestimonials.filter(t => t.featured);
    } else if (currentFilter === 'program' && currentProgram) {
        filteredTestimonials = allTestimonials.filter(t => 
            t.program.toLowerCase().includes(currentProgram.toLowerCase())
        );
    }
    displayTestimonials();
}

function displayTestimonials() {
    const container = document.getElementById('testimonialsGrid');
    const loadMoreContainer = document.querySelector('.load-more-container');
    if (filteredTestimonials.length === 0) {
        container.innerHTML = '<div class="no-data"><p>No testimonials found.</p></div>';
        loadMoreContainer.style.display = 'none';
        return;
    }
    const testimonialsToShow = filteredTestimonials.slice(0, displayedCount);
    container.innerHTML = testimonialsToShow.map(t => `
        <div class="testimonial-card-full ${t.featured ? 'featured' : ''}">
            ${t.featured ? '<div class="featured-badge"><i class="fas fa-star"></i> Featured</div>' : ''}
            <div class="testimonial-header-full">
                <img src="${t.avatar || '/images/default-avatar.jpg'}" alt="${t.studentName}" class="testimonial-avatar-large">
                <div class="testimonial-info-full">
                    <h3>${t.studentName}</h3>
                    <div class="testimonial-program">${t.program}</div>
                    <div class="testimonial-year">Class of ${t.graduationYear}</div>
                </div>
            </div>
            <div class="testimonial-rating-full">${generateStars(t.rating)}</div>
            <div class="testimonial-content-full"><p>"${t.content}"</p></div>
        </div>
    `).join('');
    loadMoreContainer.style.display = filteredTestimonials.length > displayedCount ? 'block' : 'none';
}

function loadMore() {
    displayedCount += 6;
    displayTestimonials();
}

async function loadFeaturedQuote() {
    try {
        const response = await api.getPublicTestimonials({ featured: true, limit: 1 });
        if (response.success && response.data.testimonials.length > 0) {
            const f = response.data.testimonials[0];
            document.getElementById('featuredQuote').innerHTML = `
                <p>"${f.content}"</p>
                <footer><strong>${f.studentName}</strong><span>${f.program}, Class of ${f.graduationYear}</span></footer>
            `;
        }
    } catch (error) {
        console.error('Error loading featured quote:', error);
    }
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += i <= rating ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
    }
    return stars;
}

// Initialize Write Review Button
function initWriteReviewButton() {
    const writeBtn = document.getElementById('writeReviewBtn');
    if (writeBtn) {
        writeBtn.addEventListener('click', toggleWriteReviewSection);
        console.log('Write Review button initialized');
    } else {
        console.error('Write Review button not found');
    }
}

// Inline Review Form Functions
function toggleWriteReviewSection() {
    console.log('toggleWriteReviewSection called');
    
    const reviewForm = document.getElementById('inlineReviewForm');
    const writeButton = document.getElementById('writeReviewBtn');
    
    if (!reviewForm || !writeButton) {
        console.error('Required elements not found');
        return;
    }
    
    if (reviewForm.style.display === 'none' || !reviewForm.style.display) {
        console.log('Opening review form');
        reviewForm.style.display = 'block';
        
        // Pre-fill form if user is logged in
        if (isAuthenticated()) {
            prefillInlineReviewForm();
        }
        
        // Hide testimonials grid temporarily for better focus
        const grid = document.getElementById('testimonialsGrid');
        if (grid) grid.style.opacity = '0.3';
        
        // Scroll to form immediately
        setTimeout(() => {
            reviewForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            // Change button text
            writeButton.innerHTML = '<i class="fas fa-times"></i> Cancel';
        }, 50);
    } else {
        console.log('Closing review form');
        reviewForm.style.display = 'none';
        const grid = document.getElementById('testimonialsGrid');
        if (grid) grid.style.opacity = '1';
        writeButton.innerHTML = '<i class="fas fa-pen"></i> Write a Review';
    }
}

function closeInlineReviewForm() {
    const reviewForm = document.getElementById('inlineReviewForm');
    const writeButton = document.getElementById('writeReviewBtn');
    
    if (reviewForm) reviewForm.style.display = 'none';
    
    const grid = document.getElementById('testimonialsGrid');
    if (grid) grid.style.opacity = '1';
    
    const form = document.getElementById('inlineTestimonialForm');
    if (form) form.reset();
    
    const successMsg = document.getElementById('inlineReviewSuccessMessage');
    if (successMsg) successMsg.style.display = 'none';
    
    // Reset button text
    if (writeButton) {
        writeButton.innerHTML = '<i class="fas fa-pen"></i> Write a Review';
    }
    
    // Scroll back to section header
    const sectionHeader = document.querySelector('.section-header-wrapper');
    if (sectionHeader) {
        sectionHeader.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function prefillInlineReviewForm() {
    const user = getUserData();
    if (user) {
        // Pre-fill name from user data
        const nameField = document.getElementById('inlineReviewerName');
        if (nameField && user.username) {
            nameField.value = user.username;
        }
        
        // Pre-fill program and batch from localStorage if available
        const program = localStorage.getItem('student_program');
        const batch = localStorage.getItem('student_batch');
        
        const programField = document.getElementById('inlineReviewerProgram');
        const yearField = document.getElementById('inlineReviewerYear');
        
        if (programField && program) {
            programField.value = program;
        }
        
        if (yearField && batch) {
            // Extract year from batch (e.g., "2020-2024" -> 2024)
            const yearMatch = batch.match(/\d{4}/g);
            if (yearMatch) {
                yearField.value = yearMatch[yearMatch.length - 1];
            }
        }
    }
}

function initReviewForm() {
    const form = document.getElementById('inlineTestimonialForm');
    const textarea = document.getElementById('inlineReviewContent');
    const charCount = document.querySelector('.char-count-inline');
    
    // Character counter
    if (textarea && charCount) {
        textarea.addEventListener('input', () => {
            const count = textarea.value.length;
            charCount.textContent = `${count}/1000`;
            charCount.style.color = count > 900 ? '#e74c3c' : '#7f8c8d';
        });
    }
    
    // Form submission
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await submitInlineReview();
        });
    }
}

async function submitInlineReview() {
    // Check if user is logged in before submitting
    if (!isAuthenticated()) {
        if (confirm('You need to be logged in to submit a review. Would you like to login or register?')) {
            const currentUrl = window.location.pathname.split('/').pop();
            window.location.href = `student-login.html?return=${currentUrl}`;
        }
        return;
    }
    
    // Check if user is a student
    const user = getUserData();
    if (user && user.role !== 'user') {
        alert('Only students can write reviews. Admin and staff accounts cannot submit reviews.');
        return;
    }
    
    const form = document.getElementById('inlineTestimonialForm');
    const submitBtn = document.getElementById('inlineSubmitReviewBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    const successMessage = document.getElementById('inlineReviewSuccessMessage');
    
    // Get rating
    const ratingInput = document.querySelector('input[name="inlineRating"]:checked');
    if (!ratingInput) {
        alert('Please select a rating');
        return;
    }
    
    // Show loading
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';
    
    try {
        const testimonialData = {
            studentName: document.getElementById('inlineReviewerName').value,
            program: document.getElementById('inlineReviewerProgram').value,
            graduationYear: parseInt(document.getElementById('inlineReviewerYear').value),
            content: document.getElementById('inlineReviewContent').value,
            rating: parseInt(ratingInput.value),
            position: document.getElementById('inlineReviewerPosition').value || undefined,
            company: document.getElementById('inlineReviewerCompany').value || undefined
        };
        
        const response = await api.createTestimonial(testimonialData);
        
        if (response.success) {
            // Hide form and show success message
            form.style.display = 'none';
            successMessage.style.display = 'flex';
            
            // Show success notification
            showSuccessNotification();
            
            // Wait 2 seconds, then redirect to homepage
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }
    } catch (error) {
        console.error('Error submitting review:', error);
        alert('Failed to submit review. Please try again.');
    } finally {
        submitBtn.disabled = false;
        btnText.style.display = 'inline-block';
        btnLoader.style.display = 'none';
    }
}

function showSuccessNotification() {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <div>
                <h4>Review Submitted Successfully!</h4>
                <p>Thank you for sharing your experience. Redirecting to homepage...</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove notification after redirect
    setTimeout(() => {
        notification.classList.remove('show');
    }, 1800);
}
