// Student Registration Handler
document.addEventListener('DOMContentLoaded', () => {
    if (isAuthenticated()) {
        window.location.href = 'student.html';
    }
    initRegisterForm();
});

function initRegisterForm() {
    const form = document.getElementById('registerForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        await handleRegister();
    });
}

async function handleRegister() {
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const program = document.getElementById('program').value.trim();
    const batch = document.getElementById('batch').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const registerBtn = document.getElementById('registerBtn');
    const btnText = registerBtn.querySelector('.btn-text');
    const btnLoader = registerBtn.querySelector('.btn-loader');
    const errorAlert = document.getElementById('errorAlert');

    // Validate passwords match
    if (password !== confirmPassword) {
        document.getElementById('errorText').textContent = 'Passwords do not match';
        errorAlert.style.display = 'flex';
        return;
    }

    // Validate password length
    if (password.length < 6) {
        document.getElementById('errorText').textContent = 'Password must be at least 6 characters';
        errorAlert.style.display = 'flex';
        return;
    }

    // Hide previous errors
    errorAlert.style.display = 'none';

    // Show loading
    registerBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';

    try {
        const response = await api.register({ 
            username, 
            email, 
            password,
            role: 'user' // Student role
        });

        if (response.success) {
            // Store student details in localStorage temporarily
            localStorage.setItem('student_program', program);
            localStorage.setItem('student_batch', batch);
            
            alert('Registration successful! You can now write reviews.');
            
            // Check if redirected from write review
            const returnUrl = new URLSearchParams(window.location.search).get('return');
            if (returnUrl) {
                window.location.href = returnUrl;
            } else {
                window.location.href = 'student.html';
            }
        }
    } catch (error) {
        console.error('Registration error:', error);
        document.getElementById('errorText').textContent = error.message || 'Registration failed';
        errorAlert.style.display = 'flex';
    } finally {
        registerBtn.disabled = false;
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
