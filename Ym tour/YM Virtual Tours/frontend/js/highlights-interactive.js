// Interactive Campus Highlights with Detailed Modals

// Initialize search functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Highlights interactive loaded!');
    
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }
    
    initHighlights();
    initBackToTop();
    initNewsletter();
    initSmoothScroll();
});

// Detailed Highlight Data
const highlightDetails = {
    infrastructure: {
        icon: 'fa-building',
        title: 'Modern Infrastructure',
        description: 'Experience world-class educational facilities designed for the future',
        details: [
            {
                subtitle: 'Smart Classrooms',
                content: 'All classrooms are equipped with smart boards, high-definition projectors, and audio systems for interactive learning. Temperature-controlled environment ensures comfort throughout the year.'
            },
            {
                subtitle: 'Digital Learning',
                content: 'High-speed internet connectivity in every classroom enables seamless access to online resources, virtual labs, and e-learning platforms.'
            },
            {
                subtitle: 'Accessibility',
                content: 'Wheelchair-accessible ramps, elevators, and specially designed facilities ensure inclusive education for all students.'
            },
            {
                subtitle: 'Safety & Security',
                content: '24/7 CCTV surveillance, biometric attendance systems, and trained security personnel ensure a safe learning environment.'
            }
        ],
        stats: [
            { number: '100+', label: 'Smart Classrooms' },
            { number: '24/7', label: 'Security' },
            { number: '100%', label: 'Wi-Fi Coverage' }
        ]
    },
    laboratories: {
        icon: 'fa-flask',
        title: 'Advanced Laboratories',
        description: 'State-of-the-art labs equipped with cutting-edge technology',
        details: [
            {
                subtitle: 'Computer Science Labs',
                content: 'Latest generation computers with high-end processors, dual monitors, and specialized software for programming, AI/ML, web development, and cybersecurity training.'
            },
            {
                subtitle: 'Physics Laboratory',
                content: 'Advanced equipment for mechanics, optics, electronics, and modern physics experiments. Digital sensors and data acquisition systems for precise measurements.'
            },
            {
                subtitle: 'Chemistry Laboratory',
                content: 'Well-ventilated labs with fume hoods, analytical instruments including spectrophotometers, pH meters, and chromatography equipment for organic and inorganic chemistry.'
            },
            {
                subtitle: 'Microbiology Laboratory',
                content: 'Sterile environment with autoclaves, incubators, microscopes, and culture media preparation facilities. Separate sections for bacteriology, virology, and mycology.'
            }
        ],
        stats: [
            { number: '15+', label: 'Specialized Labs' },
            { number: '500+', label: 'Instruments' },
            { number: '100%', label: 'Safety Compliance' }
        ]
    },
    library: {
        icon: 'fa-book-reader',
        title: 'Digital Library',
        description: 'A treasure trove of knowledge with extensive resources',
        details: [
            {
                subtitle: 'Book Collection',
                content: 'Over 50,000 books covering all subjects, including reference books, textbooks, research publications, and general reading materials. Regular updates with latest editions.'
            },
            {
                subtitle: 'Digital Resources',
                content: 'Access to e-journals, e-books, online databases, and digital archives. Subscriptions to IEEE, Springer, JSTOR, and other premium academic resources.'
            },
            {
                subtitle: 'Reading Spaces',
                content: 'Comfortable seating arrangements with individual study carrels, group discussion rooms, and silent reading zones. Air-conditioned environment for focused study.'
            },
            {
                subtitle: '24/7 Online Access',
                content: 'Remote access to digital library resources from anywhere. Mobile app available for easy browsing and downloading of materials.'
            }
        ],
        stats: [
            { number: '50,000+', label: 'Books' },
            { number: '10,000+', label: 'E-Resources' },
            { number: '24/7', label: 'Online Access' }
        ]
    },
    sports: {
        icon: 'fa-trophy',
        title: 'Sports Complex',
        description: 'Comprehensive facilities for physical fitness and sports excellence',
        details: [
            {
                subtitle: 'Outdoor Sports',
                content: 'Full-size cricket ground with professional pitch, basketball and volleyball courts, football field, and athletic track for running and field events.'
            },
            {
                subtitle: 'Indoor Facilities',
                content: 'Badminton courts, table tennis, chess, carrom, and other indoor games. Separate halls for yoga, aerobics, and martial arts training.'
            },
            {
                subtitle: 'Gymnasium',
                content: 'Fully-equipped gym with modern cardio machines, weight training equipment, and professional trainers. Separate timings for male and female students.'
            },
            {
                subtitle: 'Sports Programs',
                content: 'Regular coaching sessions, inter-college tournaments, annual sports day, and participation in state and national level competitions.'
            }
        ],
        stats: [
            { number: '10+', label: 'Sports Activities' },
            { number: '5', label: 'Professional Coaches' },
            { number: '50+', label: 'Tournaments/Year' }
        ]
    },
    wifi: {
        icon: 'fa-wifi',
        title: 'Wi-Fi Campus',
        description: 'Stay connected with high-speed internet everywhere',
        details: [
            {
                subtitle: 'Complete Coverage',
                content: 'High-speed wireless internet available in all classrooms, laboratories, library, cafeteria, and outdoor areas. No dead zones across the entire campus.'
            },
            {
                subtitle: 'High Bandwidth',
                content: '1 Gbps fiber optic connection ensures fast downloads, smooth video streaming, and lag-free online classes. Dedicated bandwidth for academic purposes.'
            },
            {
                subtitle: 'Secure Network',
                content: 'WPA3 encryption, firewall protection, and content filtering ensure safe browsing. Separate networks for students, faculty, and administrative purposes.'
            },
            {
                subtitle: 'Technical Support',
                content: 'Dedicated IT team available for troubleshooting and assistance. Regular maintenance ensures 99.9% uptime throughout the academic year.'
            }
        ],
        stats: [
            { number: '1 Gbps', label: 'Speed' },
            { number: '100%', label: 'Campus Coverage' },
            { number: '99.9%', label: 'Uptime' }
        ]
    },
    cafeteria: {
        icon: 'fa-utensils',
        title: 'Cafeteria & Canteen',
        description: 'Hygienic and delicious food in a comfortable setting',
        details: [
            {
                subtitle: 'Variety of Cuisine',
                content: 'North Indian, South Indian, Chinese, and continental dishes. Special menu for breakfast, lunch, and evening snacks. Vegetarian and non-vegetarian options available.'
            },
            {
                subtitle: 'Hygiene Standards',
                content: 'FSSAI certified kitchen with strict hygiene protocols. Regular health inspections, quality checks, and trained staff ensure food safety.'
            },
            {
                subtitle: 'Affordable Pricing',
                content: 'Subsidized rates for students with meal combos starting from ₹50. Monthly meal plans and prepaid cards available for convenience.'
            },
            {
                subtitle: 'Comfortable Seating',
                content: 'Spacious dining area with 300+ seating capacity. Air-conditioned section, outdoor seating, and separate areas for group discussions.'
            }
        ],
        stats: [
            { number: '300+', label: 'Seating Capacity' },
            { number: '50+', label: 'Menu Items' },
            { number: '5★', label: 'Hygiene Rating' }
        ]
    },
    transport: {
        icon: 'fa-bus',
        title: 'Transport Facility',
        description: 'Safe and convenient commute for all students',
        details: [
            {
                subtitle: 'Extensive Network',
                content: 'Bus service covering 25+ routes across Pune city including Kothrud, Shivajinagar, Hadapsar, Wakad, Hinjewadi, and surrounding areas.'
            },
            {
                subtitle: 'Well-Maintained Fleet',
                content: '30+ buses with comfortable seating, GPS tracking, and first-aid kits. Regular maintenance and safety checks ensure reliable service.'
            },
            {
                subtitle: 'Safety Measures',
                content: 'Trained drivers with valid licenses, speed governors, CCTV cameras in all buses, and female attendants in buses with girl students.'
            },
            {
                subtitle: 'Flexible Timings',
                content: 'Multiple pickup and drop times to accommodate different class schedules. Real-time bus tracking app for parents and students.'
            }
        ],
        stats: [
            { number: '30+', label: 'Buses' },
            { number: '25+', label: 'Routes' },
            { number: '2000+', label: 'Students Daily' }
        ]
    },
    placement: {
        icon: 'fa-briefcase',
        title: 'Placement Cell',
        description: 'Your gateway to successful career opportunities',
        details: [
            {
                subtitle: 'Industry Connections',
                content: 'Strong partnerships with 100+ companies including TCS, Infosys, Wipro, Cognizant, Amazon, and leading startups. Regular campus drives throughout the year.'
            },
            {
                subtitle: 'Training Programs',
                content: 'Soft skills development, aptitude training, technical workshops, mock interviews, and resume building sessions. Industry experts conduct specialized training.'
            },
            {
                subtitle: 'Career Counseling',
                content: 'One-on-one career guidance, personality development sessions, and mentorship programs. Help with higher education applications and entrance exam preparation.'
            },
            {
                subtitle: 'Placement Record',
                content: '85% placement rate with average package of ₹4.5 LPA. Highest package of ₹12 LPA. Internship opportunities during summer breaks.'
            }
        ],
        stats: [
            { number: '85%', label: 'Placement Rate' },
            { number: '100+', label: 'Partner Companies' },
            { number: '₹4.5L', label: 'Avg. Package' }
        ]
    }
};

// Initialize Highlights
function initHighlights() {
    const highlightCards = document.querySelectorAll('.highlight-card.clickable');
    const modal = document.getElementById('highlightModal');
    const overlay = document.getElementById('highlightOverlay');
    const closeBtn = document.getElementById('closeHighlightModal');
    
    highlightCards.forEach(card => {
        card.addEventListener('click', function() {
            const highlightType = this.getAttribute('data-highlight');
            showHighlightModal(highlightType);
        });
    });
    
    // Close modal
    closeBtn.addEventListener('click', closeHighlightModal);
    overlay.addEventListener('click', closeHighlightModal);
    
    // ESC key to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeHighlightModal();
        }
    });
}

// Show Highlight Modal
function showHighlightModal(type) {
    const modal = document.getElementById('highlightModal');
    const data = highlightDetails[type];
    
    if (!data) return;
    
    // Update modal content
    document.getElementById('modalIcon').innerHTML = `<i class="fas ${data.icon}"></i>`;
    document.getElementById('modalTitle').textContent = data.title;
    
    let bodyHTML = `
        <p class="modal-description">${data.description}</p>
        <div class="modal-stats">
            ${data.stats.map(stat => `
                <div class="stat-box">
                    <div class="stat-number">${stat.number}</div>
                    <div class="stat-label">${stat.label}</div>
                </div>
            `).join('')}
        </div>
        <div class="modal-details">
            ${data.details.map(detail => `
                <div class="detail-section">
                    <h4><i class="fas fa-check-circle"></i> ${detail.subtitle}</h4>
                    <p>${detail.content}</p>
                </div>
            `).join('')}
        </div>
    `;
    
    document.getElementById('modalBody').innerHTML = bodyHTML;
    
    // Show modal with animation
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Highlight Modal
function closeHighlightModal() {
    const modal = document.getElementById('highlightModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Testimonials are now static grid - no JavaScript needed
function initTestimonialsMarquee() {
    // Grid layout - no slider functionality needed
    console.log('Testimonials using static grid layout');
    return;
    
    const cards = Array.from(track.querySelectorAll('.testimonial-card'));
    const totalCards = cards.length;
    let currentIndex = 0;
    let isAutoPlaying = false; // Start with manual mode
    let autoPlayInterval;
    let progressInterval;
    
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const autoPlayBtn = document.getElementById('autoPlayBtn');
    const manualBtn = document.getElementById('manualBtn');
    const indicatorsContainer = document.getElementById('testimonialIndicators');
    const progressBar = document.getElementById('progressBar');
    const progressContainer = document.getElementById('testimonialProgress');
    
    // Create indicators
    function createIndicators() {
        indicatorsContainer.innerHTML = '';
        cards.forEach((_, index) => {
            const indicator = document.createElement('button');
            indicator.className = 'indicator-dot';
            if (index === 0) indicator.classList.add('active');
            indicator.addEventListener('click', () => goToSlide(index));
            indicatorsContainer.appendChild(indicator);
        });
    }
    
    // Update indicators
    function updateIndicators() {
        const dots = indicatorsContainer.querySelectorAll('.indicator-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    // Show testimonial
    function showTestimonial(index, smooth = true) {
        if (!smooth) {
            track.style.transition = 'none';
        } else {
            track.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        }
        
        // Remove active class from all cards
        cards.forEach((card) => {
            card.classList.remove('active');
        });
        
        // Add active class to current card
        if (cards[index]) {
            cards[index].classList.add('active');
        }
        
        const offset = -index * 100;
        track.style.transform = `translateX(${offset}%)`;
        
        updateIndicators();
        resetProgress();
        
        console.log('Showing testimonial:', index, 'of', totalCards);
    }
    
    // Go to specific slide
    function goToSlide(index) {
        currentIndex = index;
        showTestimonial(currentIndex);
        if (isAutoPlaying) {
            stopAutoPlay();
            startAutoPlay();
        }
    }
    
    // Next testimonial
    function nextTestimonial() {
        currentIndex = (currentIndex + 1) % totalCards;
        showTestimonial(currentIndex);
    }
    
    // Previous testimonial
    function prevTestimonial() {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        showTestimonial(currentIndex);
    }
    
    // Progress bar animation
    function resetProgress() {
        if (progressBar) {
            progressBar.style.transition = 'none';
            progressBar.style.width = '0%';
            setTimeout(() => {
                progressBar.style.transition = 'width 4s linear';
                if (isAutoPlaying) {
                    progressBar.style.width = '100%';
                }
            }, 50);
        }
    }
    
    // Auto play functions
    function startAutoPlay() {
        stopAutoPlay();
        isAutoPlaying = true;
        progressContainer.classList.add('active');
        resetProgress();
        autoPlayInterval = setInterval(nextTestimonial, 4000);
    }
    
    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
        if (progressBar) {
            progressBar.style.width = '0%';
        }
    }
    
    // Toggle auto/manual mode
    function setAutoMode() {
        isAutoPlaying = true;
        autoPlayBtn.classList.add('active');
        manualBtn.classList.remove('active');
        progressContainer.classList.add('active');
        startAutoPlay();
    }
    
    function setManualMode() {
        isAutoPlaying = false;
        autoPlayBtn.classList.remove('active');
        manualBtn.classList.add('active');
        progressContainer.classList.remove('active');
        stopAutoPlay();
    }
    
    // Button event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevTestimonial();
            if (isAutoPlaying) {
                stopAutoPlay();
                startAutoPlay();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextTestimonial();
            if (isAutoPlaying) {
                stopAutoPlay();
                startAutoPlay();
            }
        });
    }
    
    if (autoPlayBtn) {
        autoPlayBtn.addEventListener('click', setAutoMode);
    }
    
    if (manualBtn) {
        manualBtn.addEventListener('click', setManualMode);
    }
    
    // Pause on hover (only in auto mode)
    track.addEventListener('mouseenter', () => {
        if (isAutoPlaying) {
            stopAutoPlay();
        }
    });
    
    track.addEventListener('mouseleave', () => {
        if (isAutoPlaying) {
            startAutoPlay();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevTestimonial();
        } else if (e.key === 'ArrowRight') {
            nextTestimonial();
        }
    });
    
    // Initialize
    createIndicators();
    
    // Ensure first card is active
    if (cards.length > 0) {
        cards[0].classList.add('active');
    }
    
    showTestimonial(0, false);
    
    console.log('Testimonials initialized:', {
        totalCards,
        mode: isAutoPlaying ? 'auto' : 'manual',
        cards: cards.length
    });
}
