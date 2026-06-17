// Student Login Handler
let otpSent = false;
let userEmail = '';
let userPassword = '';

document.addEventListener('DOMContentLoaded', () => {
    if (isAuthenticated()) {
        window.location.href = 'student.html';
        return;
    }

    // If redirected back from OAuth with token in hash, store it
    const hash = window.location.hash;
    const match = hash && hash.match(/#token=([^&]+)/);
    if (match && match[1]) {
        const token = decodeURIComponent(match[1]);
        localStorage.setItem('token', token);
        window.location.hash = '';
        window.location.href = 'student.html';
        return;
    }

    initLoginForm();
});

function initLoginForm() {
    const form = document.getElementById('loginForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        await handleLogin();
    });
    
    // Allow OTP input to accept only numbers
    const otpInput = document.getElementById('otp');
    if (otpInput) {
        otpInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }
}

async function sendOTP() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('initialPassword').value;
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    const btnText = sendOtpBtn.querySelector('.btn-text');
    const btnLoader = sendOtpBtn.querySelector('.btn-loader');
    
    if (!email) {
        alert('Please enter your email address');
        return;
    }
    
    if (!password) {
        alert('Please enter your password');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Show loading
    sendOtpBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';
    
    try {
        const base = window.API_BASE_URL || '/api';
        await fetch(`${base}/auth/otp/request`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });

        userEmail = email;
        userPassword = password;
        otpSent = true;

        document.getElementById('emailStep').classList.remove('active');
        document.getElementById('emailStep').style.display = 'none';
        document.getElementById('otpPasswordStep').style.display = 'block';
        document.getElementById('emailDisplay').textContent = email;

        alert('OTP sent to your email. Check inbox or server logs in dev.');
    } catch (error) {
        console.error('Error sending OTP:', error);
        alert('Failed to send OTP. Please try again.');
    } finally {
        sendOtpBtn.disabled = false;
        btnText.style.display = 'inline-block';
        btnLoader.style.display = 'none';
    }
}

function backToEmail() {
    document.getElementById('otpPasswordStep').style.display = 'none';
    document.getElementById('emailStep').classList.add('active');
    document.getElementById('emailStep').style.display = 'block';
    document.getElementById('otp').value = '';
    document.getElementById('errorAlert').style.display = 'none';
    userPassword = '';
}

async function resendOTP() {
    const resendBtn = document.getElementById('resendOtpBtn');
    resendBtn.disabled = true;
    
    try {
        const base = window.API_BASE_URL || '/api';
        await fetch(`${base}/auth/otp/request`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: userEmail })
        });
        alert('OTP resent to ' + userEmail);
    } catch (error) {
        alert('Failed to resend OTP');
    } finally {
        resendBtn.disabled = false;
    }
}

function loginWithGithub() {
    const base = window.API_BASE_URL || '/api';
    window.location.href = `${base}/auth/oauth/github`;
}

function loginWithApple() {
    alert('Apple Sign In requires additional setup. See README for configuration.');
}

function loginWithGoogle() {
    const base = window.API_BASE_URL || '/api';
    window.location.href = `${base}/auth/oauth/google`;
}

async function handleLogin() {
    const otp = document.getElementById('otp').value.trim();
    const loginBtn = document.getElementById('loginBtn');
    const btnText = loginBtn.querySelector('.btn-text');
    const btnLoader = loginBtn.querySelector('.btn-loader');
    const errorAlert = document.getElementById('errorAlert');

    // Validate OTP
    if (!otp || otp.length !== 6) {
        document.getElementById('errorText').textContent = 'Please enter a valid 6-digit OTP';
        errorAlert.style.display = 'flex';
        return;
    }

    // Hide previous errors
    errorAlert.style.display = 'none';

    // Show loading
    loginBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';

    try {
        const base = window.API_BASE_URL || '/api';
        const verifyRes = await fetch(`${base}/auth/otp/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: userEmail, code: otp })
        });
        if (!verifyRes.ok) throw new Error('Invalid OTP. Please try again.');
        const verified = await verifyRes.json();

        const response = { success: verified.success, data: verified.data };

        if (response.success) {
            // Check if user is a student
            if (response.data.user.role === 'user') {
                // Check if redirected from write review
                const returnUrl = new URLSearchParams(window.location.search).get('return');
                if (returnUrl) {
                    window.location.href = returnUrl;
                } else {
                    window.location.href = 'student.html';
                }
            } else {
                throw new Error('This login is for students only. Admin users should use the admin login.');
            }
        }
    } catch (error) {
        console.error('Login error:', error);
        document.getElementById('errorText').textContent = error.message || 'Invalid credentials or OTP';
        errorAlert.style.display = 'flex';
    } finally {
        loginBtn.disabled = false;
        btnText.style.display = 'inline-block';
        btnLoader.style.display = 'none';
    }
}

function togglePassword(fieldId) {
    const passwordInput = document.getElementById(fieldId);
    const toggleBtn = passwordInput.nextElementSibling.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}
