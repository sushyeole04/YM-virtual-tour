// Enhanced Authentication with Dark Mode & Visitor Tracking
let currentEmail = '';
let otpTimer = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    loadVisitorStats();
    trackPageVisit();
    setupFormHandlers();
    setupOTPInputs();
});

// ============================================
// Dark Mode Toggle
// ============================================

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('themeIcon');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// ============================================
// Visitor Tracking & Statistics
// ============================================

async function trackPageVisit() {
    try {
        const sessionId = getOrCreateSessionId();
        
        const response = await fetch(`${API_BASE_URL}/api/analytics/track`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                event: 'page_visit',
                sessionId: sessionId,
                data: {
                    page: 'auth',
                    timestamp: new Date().toISOString(),
                    userAgent: navigator.userAgent
                }
            })
        });
        
        if (response.ok) {
            console.log('Page visit tracked');
        }
    } catch (error) {
        console.error('Error tracking visit:', error);
    }
}

async function loadVisitorStats() {
    try {
        // Simulate loading stats - replace with actual API call
        animateCounter('totalVisitors', 0, 1247, 2000);
        animateCounter('activeUsers', 0, 89, 2000);
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

function animateCounter(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

function getOrCreateSessionId() {
    let sessionId = sessionStorage.getItem('sessionId');
    if (!sessionId) {
        sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        sessionStorage.setItem('sessionId', sessionId);
    }
    return sessionId;
}

// ============================================
// Form Handlers
// ============================================

function setupFormHandlers() {
    // Login Form
    document.getElementById('loginFormElement').addEventListener('submit', handleLogin);
    
    // Signup Form
    document.getElementById('signupFormElement').addEventListener('submit', handleSignup);
    
    // OTP Form
    document.getElementById('otpFormElement').addEventListener('submit', handleOTPVerification);
    
    // Resend OTP
    document.getElementById('resendOTP').addEventListener('click', handleResendOTP);
    
    // Password Strength
    document.getElementById('signupPassword').addEventListener('input', checkPasswordStrength);
}

async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showAlert('Please fill in all fields', 'error');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            currentEmail = email;
            showAlert('OTP sent to your email!', 'success');
            showOTPForm();
            startOTPTimer();
        } else {
            showAlert(result.message || 'Login failed', 'error');
        }
    } catch (error) {
        showAlert('Network error. Please try again.', 'error');
        console.error('Login error:', error);
    } finally {
        hideLoading();
    }
}

async function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showAlert('Please fill in all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showAlert('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showAlert('Password must be at least 6 characters', 'error');
        return;
    }
    
    if (!agreeTerms) {
        showAlert('Please agree to the terms and conditions', 'error');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            currentEmail = email;
            showAlert('Registration successful! OTP sent to your email.', 'success');
            showOTPForm();
            startOTPTimer();
        } else {
            showAlert(result.message || 'Registration failed', 'error');
        }
    } catch (error) {
        showAlert('Network error. Please try again.', 'error');
        console.error('Signup error:', error);
    } finally {
        hideLoading();
    }
}

async function handleOTPVerification(e) {
    e.preventDefault();
    
    const otpInputs = document.querySelectorAll('.otp-input');
    const otp = Array.from(otpInputs).map(input => input.value).join('');
    
    if (otp.length !== 6) {
        showAlert('Please enter complete OTP', 'error');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/verify-otp`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email: currentEmail, otp })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            // Save token and user data
            localStorage.setItem('token', result.data.token);
            localStorage.setItem('user', JSON.stringify(result.data.user));
            
            showAlert('Login successful! Redirecting...', 'success');
            
            // Redirect based on role
            setTimeout(() => {
                if (result.data.user.role === 'admin') {
                    window.location.href = 'admin/dashboard.html';
                } else {
                    window.location.href = 'student-dashboard.html';
                }
            }, 1500);
        } else {
            showAlert(result.message || 'Invalid OTP', 'error');
        }
    } catch (error) {
        showAlert('Network error. Please try again.', 'error');
        console.error('OTP verification error:', error);
    } finally {
        hideLoading();
    }
}

async function handleResendOTP(e) {
    e.preventDefault();
    
    if (!currentEmail) {
        showAlert('Please login first', 'error');
        return;
    }
    
    showLoading();
    
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                email: currentEmail, 
                password: 'resend' // Backend should handle resend
            })
        });
        
        if (response.ok) {
            showAlert('New OTP sent to your email!', 'success');
            startOTPTimer();
        } else {
            showAlert('Failed to resend OTP', 'error');
        }
    } catch (error) {
        showAlert('Network error. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

// ============================================
// OTP Input Handling
// ============================================

function setupOTPInputs() {
    const inputs = document.querySelectorAll('.otp-input');
    
    inputs.forEach((input, index) => {
        // Auto-focus next input
        input.addEventListener('input', (e) => {
            if (e.target.value.length === 1 && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
        });
        
        // Handle backspace
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                inputs[index - 1].focus();
            }
        });
        
        // Only allow numbers
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
        
        // Handle paste
        input.addEventListener('paste', (e) => {
            e.preventDefault();
            const pastedData = e.clipboardData.getData('text').slice(0, 6);
            const digits = pastedData.split('');
            
            digits.forEach((digit, i) => {
                if (inputs[i]) {
                    inputs[i].value = digit;
                }
            });
            
            if (inputs[digits.length]) {
                inputs[digits.length].focus();
            }
        });
    });
}

function startOTPTimer() {
    let timeLeft = 300; // 5 minutes
    const timerElement = document.getElementById('otpTimer');
    
    if (otpTimer) {
        clearInterval(otpTimer);
    }
    
    otpTimer = setInterval(() => {
        timeLeft--;
        
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(otpTimer);
            showAlert('OTP expired. Please request a new one.', 'error');
        }
    }, 1000);
}

// ============================================
// Password Strength Checker
// ============================================

function checkPasswordStrength() {
    const password = document.getElementById('signupPassword').value;
    const strengthBar = document.getElementById('passwordStrength');
    
    let strength = 0;
    
    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;
    
    strengthBar.className = 'password-strength';
    
    if (strength <= 2) {
        strengthBar.classList.add('weak');
    } else if (strength <= 4) {
        strengthBar.classList.add('medium');
    } else {
        strengthBar.classList.add('strong');
    }
}

// ============================================
// Form Navigation
// ============================================

function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('otpForm').style.display = 'none';
    
    document.getElementById('loginForm').classList.add('fade-in');
}

function showSignup() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
    document.getElementById('otpForm').style.display = 'none';
    
    document.getElementById('signupForm').classList.add('fade-in');
}

function showOTPForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('otpForm').style.display = 'block';
    
    document.getElementById('otpForm').classList.add('fade-in');
    
    // Focus first OTP input
    document.querySelector('.otp-input').focus();
}

// ============================================
// Password Toggle
// ============================================

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.password-toggle');
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// ============================================
// UI Helpers
// ============================================

function showLoading() {
    document.getElementById('loadingOverlay').classList.add('active');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('active');
}

function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.alert');
    existingAlerts.forEach(alert => alert.remove());
    
    // Create new alert
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 
                 type === 'error' ? 'fa-exclamation-circle' : 
                 'fa-info-circle';
    
    alert.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    // Insert at top of active form
    const activeForm = document.querySelector('.auth-form-wrapper[style*="display: block"], .auth-form-wrapper:not([style*="display: none"])');
    if (activeForm) {
        activeForm.querySelector('.auth-form').insertBefore(alert, activeForm.querySelector('.auth-form').firstChild);
    }
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// ============================================
// Social Login (Coming Soon)
// ============================================

function showComingSoon(provider) {
    showAlert(`${provider} login coming soon! We're working on integrating social authentication.`, 'info');
}

// ============================================
// Social Login Event Listeners (Removed - using onclick)
// ============================================

/*
document.querySelectorAll('.btn-social').forEach(button => {
    button.addEventListener('click', function() {
        const provider = this.classList.contains('btn-google') ? 'Google' : 'GitHub';
        showAlert(`${provider} login coming soon!`, 'info');
    });
});
*/
