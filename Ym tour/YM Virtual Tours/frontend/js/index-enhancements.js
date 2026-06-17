// Index Page Enhancements JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initProgramsModal();
    initTestimonialsSlider();
    initChatbot();
});

// Programs Modal Functionality
function initProgramsModal() {
    const programsToggle = document.getElementById('programsToggle');
    const programsModal = document.getElementById('programsModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');

    // Open modal
    if (programsToggle) {
        programsToggle.addEventListener('click', function(e) {
            e.preventDefault();
            programsModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Close modal
    function closeModal() {
        programsModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && programsModal.classList.contains('active')) {
            closeModal();
        }
    });
}

// View Department Function
function viewDepartment(dept) {
    // Close modal first
    document.getElementById('programsModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Navigate to department page
    setTimeout(() => {
        window.location.href = `dept-${dept}.html`;
    }, 300);
}

// Testimonials Slider Functionality
function initTestimonialsSlider() {
    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotsContainer = document.getElementById('testimonialDots');
    
    if (!track) return;
    
    const cards = track.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    const totalCards = cards.length;

    // Create dots
    for (let i = 0; i < totalCards; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.querySelectorAll('.dot');

    function updateSlider() {
        // Update cards
        cards.forEach((card, index) => {
            card.classList.remove('active');
            if (index === currentIndex) {
                card.classList.add('active');
            }
        });

        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === currentIndex) {
                dot.classList.add('active');
            }
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        updateSlider();
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalCards;
        updateSlider();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateSlider();
    }

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // Auto-advance every 5 seconds
    let autoAdvance = setInterval(nextSlide, 5000);

    // Pause auto-advance on hover
    track.addEventListener('mouseenter', () => {
        clearInterval(autoAdvance);
    });

    track.addEventListener('mouseleave', () => {
        autoAdvance = setInterval(nextSlide, 5000);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            clearInterval(autoAdvance);
            autoAdvance = setInterval(nextSlide, 5000);
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            clearInterval(autoAdvance);
            autoAdvance = setInterval(nextSlide, 5000);
        }
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        }
        if (touchEndX > touchStartX + 50) {
            prevSlide();
        }
        clearInterval(autoAdvance);
        autoAdvance = setInterval(nextSlide, 5000);
    }
}

// Chatbot Functionality
function initChatbot() {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotModal = document.getElementById('chatbotModal');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotVoice = document.getElementById('chatbotVoice');
    const chatbotBody = document.getElementById('chatbotBody');

    // Toggle chatbot
    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', () => {
            chatbotModal.classList.toggle('active');
            if (chatbotModal.classList.contains('active')) {
                chatbotInput.focus();
            }
        });
    }

    // Close chatbot
    if (chatbotClose) {
        chatbotClose.addEventListener('click', () => {
            chatbotModal.classList.remove('active');
        });
    }

    // Send message
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, 'user');
        chatbotInput.value = '';

        // Simulate bot response (replace with actual API call)
        setTimeout(() => {
            const response = getBotResponse(message);
            addMessage(response, 'bot');
        }, 500);
    }

    if (chatbotSend) {
        chatbotSend.addEventListener('click', sendMessage);
    }

    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Voice input
    if (chatbotVoice) {
        chatbotVoice.addEventListener('click', () => {
            if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
                const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
                const recognition = new SpeechRecognition();
                
                recognition.lang = 'en-US';
                recognition.continuous = false;
                recognition.interimResults = false;
                
                recognition.onstart = function() {
                    chatbotVoice.style.background = '#e74c3c';
                };
                
                recognition.onresult = function(event) {
                    const transcript = event.results[0][0].transcript;
                    chatbotInput.value = transcript;
                    sendMessage();
                };
                
                recognition.onerror = function(event) {
                    console.error('Speech recognition error:', event.error);
                };
                
                recognition.onend = function() {
                    chatbotVoice.style.background = '';
                };
                
                recognition.start();
            } else {
                alert('Voice input is not supported in your browser. Please use Chrome or Edge.');
            }
        });
    }

    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chatbot-message', `${type}-message`);
        
        const p = document.createElement('p');
        p.textContent = text;
        
        messageDiv.appendChild(p);
        chatbotBody.appendChild(messageDiv);
        
        // Scroll to bottom
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }

    function getBotResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Identity questions
        if (lowerMessage.includes('who created you') || lowerMessage.includes('who made you') || 
            lowerMessage.includes('who are you') || lowerMessage.includes('your creator')) {
            return "I'm SrIsh! 😊 I was created by Anish Dahal, a T.Y Computer Science student at YM College. I'm here to help you with anything you need about the college!";
        }
        
        // Greetings
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || 
            lowerMessage.includes('hey') || lowerMessage.includes('good morning') ||
            lowerMessage.includes('good afternoon') || lowerMessage.includes('good evening')) {
            return "Hello! 👋 I'm SrIsh, your friendly AI assistant. How can I help you today?";
        }
        
        // Courses
        if (lowerMessage.includes('course') || lowerMessage.includes('program') || 
            lowerMessage.includes('degree') || lowerMessage.includes('study')) {
            return "YM College offers various programs including B.Sc. Computer Science, Physics, Chemistry, Microbiology, B.Com Commerce, and B.A. Arts. Would you like to know more about any specific program?";
        }
        
        // Admission
        if (lowerMessage.includes('admission') || lowerMessage.includes('apply') || 
            lowerMessage.includes('enroll') || lowerMessage.includes('join')) {
            return "You can apply for admission through our online portal. Visit the Admissions page or click the 'Apply for Admission' button. The admission process is simple and we're here to help!";
        }
        
        // Facilities
        if (lowerMessage.includes('facility') || lowerMessage.includes('facilities') || 
            lowerMessage.includes('infrastructure') || lowerMessage.includes('campus')) {
            return "YM College has excellent facilities including modern classrooms, advanced laboratories, a digital library with 50,000+ books, sports complex, Wi-Fi campus, cafeteria, and transport services. Would you like to take a virtual tour?";
        }
        
        // Contact
        if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || 
            lowerMessage.includes('email') || lowerMessage.includes('address')) {
            return "You can reach us at: Email: info@ymcollege.edu.in | Phone: +91-20-1234-5678 | Address: Bharati Vidyapeeth Campus, Pune, Maharashtra. We're happy to help!";
        }
        
        // Default response
        return "That's a great question! I can help you with information about courses, admissions, facilities, campus life, and more. What would you like to know?";
    }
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

// Scroll animations for highlight cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.highlight-card, .program-card').forEach(card => {
    observer.observe(card);
});
