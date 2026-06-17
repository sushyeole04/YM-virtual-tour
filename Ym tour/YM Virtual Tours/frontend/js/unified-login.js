// Unified Login Handler for Student and Admin
let currentLoginType = 'student';
let otpSent = { student: false, admin: false };
let userEmail = { student: '', admin: '' };
let userPassword = { student: '', admin: '' };

document.addEventListener('DOMContentLoaded', () => {
    // Check if already authenticated
    if (isAuthenticated()) {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.role === 'admin') {
            window.location.href = 'admin/dashboard.html';
        } else {
            window.location.href = 'student.html';
        }
        return;
    }

    // Handle OAuth callback with token in hash
    const hash = window.location.hash;
    const match = hash && hash.match(/#token=([^&]+)/);
    if (match && match[1]) {
        const token = decodeURIComponent(match[1]);
        localStorage.setItem('token', token);
        window.location.hash = '';
        
        // Verify token to get user role
        verifyAndRedirect();
        return;
    }

    initLoginForms();
});

function switchLoginType(type) {
    currentLoginType = type;
    
    // Update button states
    document.querySelectorAll('.login-type-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.login-type-btn').classList.add('active');
    
    // Update section visibility
    document.querySelectorAll('.login-section').forEach(section => {
        section.classList.remove('active');
    });
    
    if (type === 'student') {
        document.getElementById('studentSection').classList.add('active');
    } else {
        document.getElementById('adminSection').classList.add('active');
    }
}

function initLoginForms() {
    // Student form
    const studentForm = document.getElementById('studentLoginForm');
    if (studentForm) {
        studentForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await handleStudentLogin();
        });
    }

    // Admin form
    const adminForm = document.getElementById('adminLoginForm');
    if (adminForm) {
        adminForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await handleAdminLogin();
        });
    }

    // Allow OTP input to accept only numbers
    const studentOtpInput = document.getElementById('studentOtp');
    if (studentOtpInput) {
        studentOtpInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }
}

// ============ STUDENT LOGIN FUNCTIONS ============

async function sendOTP(type) {
    if (type !== 'student') return;

    const email = document.getElementById('studentEmail').value.trim();
    const password = document.getElementById('studentPassword').value;
    const sendOtpBtn = document.getElementById('studentSendOtpBtn');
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
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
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

        userEmail.student = email;
        userPassword.student = password;
        otpSent.student = true;

        document.getElementById('studentEmailStep').style.display = 'none';
        document.getElementById('studentOtpStep').style.display = 'block';
        document.getElementById('studentEmailDisplay').textContent = email;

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

function backToEmail(type) {
    if (type === 'student') {
        document.getElementById('studentOtpStep').style.display = 'none';
        document.getElementById('studentEmailStep').style.display = 'block';
        document.getElementById('studentOtp').value = '';
        document.getElementById('studentErrorAlert').style.display = 'none';
        userPassword.student = '';
    }
}

async function resendOTP(type) {
    if (type !== 'student') return;

    const resendBtn = document.getElementById('studentResendOtpBtn');
    resendBtn.disabled = true;
    
    try {
        const base = window.API_BASE_URL || '/api';
        await fetch(`${base}/auth/otp/request`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: userEmail.student })
        });
        alert('OTP resent to ' + userEmail.student);
    } catch (error) {
        alert('Failed to resend OTP');
    } finally {
        resendBtn.disabled = false;
    }
}

async function handleStudentLogin() {
    const otp = document.getElementById('studentOtp').value.trim();
    const loginBtn = document.getElementById('studentLoginBtn');
    const btnText = loginBtn.querySelector('.btn-text');
    const btnLoader = loginBtn.querySelector('.btn-loader');
    const errorAlert = document.getElementById('studentErrorAlert');

    if (!otp || otp.length !== 6) {
        document.getElementById('studentErrorText').textContent = 'Please enter a valid 6-digit OTP';
        errorAlert.style.display = 'flex';
        return;
    }

    errorAlert.style.display = 'none';

    loginBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';

    try {
        const base = window.API_BASE_URL || '/api';
        const verifyRes = await fetch(`${base}/auth/otp/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: userEmail.student, code: otp })
        });
        if (!verifyRes.ok) throw new Error('Invalid OTP. Please try again.');
        const verified = await verifyRes.json();

        if (verified.success) {
            localStorage.setItem('token', verified.data.token);
            localStorage.setItem('user', JSON.stringify(verified.data.user));
            
            const returnUrl = new URLSearchParams(window.location.search).get('return');
            if (returnUrl) {
                window.location.href = returnUrl;
            } else {
                window.location.href = 'student.html';
            }
        }
    } catch (error) {
        console.error('Login error:', error);
        document.getElementById('studentErrorText').textContent = error.message || 'Invalid credentials or OTP';
        errorAlert.style.display = 'flex';
    } finally {
        loginBtn.disabled = false;
        btnText.style.display = 'inline-block';
        btnLoader.style.display = 'none';
    }
}

// ============ ADMIN LOGIN FUNCTIONS ============

async function handleAdminLogin() {
    const email = document.getElementById('adminEmail').value.trim();
    const password = document.getElementById('adminPassword').value;
    const loginBtn = document.getElementById('adminLoginBtn');
    const btnText = loginBtn.querySelector('.btn-text');
    const btnLoader = loginBtn.querySelector('.btn-loader');
    const errorAlert = document.getElementById('adminErrorAlert');

    if (!email || !password) {
        document.getElementById('adminErrorText').textContent = 'Please enter email and password';
        errorAlert.style.display = 'flex';
        return;
    }

    errorAlert.style.display = 'none';
    loginBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';

    try {
        const base = window.API_BASE_URL || '/api';
        const response = await fetch(`${base}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Login failed');
        }

        const data = await response.json();

        if (data.success) {
            if (data.data.user.role === 'admin') {
                localStorage.setItem('token', data.data.token);
                localStorage.setItem('user', JSON.stringify(data.data.user));
                window.location.href = 'admin/dashboard.html';
            } else {
                throw new Error('This login is for admins only. Please use student login.');
            }
        }
    } catch (error) {
        console.error('Login error:', error);
        document.getElementById('adminErrorText').textContent = error.message || 'Invalid credentials';
        errorAlert.style.display = 'flex';
    } finally {
        loginBtn.disabled = false;
        btnText.style.display = 'inline-block';
        btnLoader.style.display = 'none';
    }
}

// ============ UTILITY FUNCTIONS ============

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

function loginWithApple(type) {
    alert('Apple Sign In requires additional setup. See README for configuration.');
}

async function verifyAndRedirect() {
    try {
        const base = window.API_BASE_URL || '/api';
        const response = await fetch(`${base}/auth/verify`, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });

        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('user', JSON.stringify(data.data.user));
            
            if (data.data.user.role === 'admin') {
                window.location.href = 'admin/dashboard.html';
            } else {
                window.location.href = 'student.html';
            }
        } else {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = 'login.html';
        }
    } catch (error) {
        console.error('Verification error:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    }
}
