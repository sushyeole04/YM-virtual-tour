// Admin Login Handler
document.addEventListener('DOMContentLoaded', () => {
  // Redirect if already logged in
  if (isAuthenticated() && isAdmin()) {
    window.location.href = 'dashboard.html';
  }

  initLoginForm();
});

function initLoginForm() {
  const form = document.getElementById('loginForm');
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    await handleLogin();
  });
}

async function handleLogin() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const loginBtn = document.getElementById('loginBtn');
  const btnText = loginBtn.querySelector('.btn-text');
  const btnLoader = loginBtn.querySelector('.btn-loader');
  const errorAlert = document.getElementById('errorAlert');

  // Hide previous errors
  errorAlert.style.display = 'none';

  // Show loading
  loginBtn.disabled = true;
  btnText.style.display = 'none';
  btnLoader.style.display = 'inline-block';

  try {
    const response = await api.login({ email, password });

    if (response.success) {
      // Check if user is admin
      if (response.data.user.role === 'admin') {
        window.location.href = 'dashboard.html';
      } else {
        throw new Error('Access denied. Admin privileges required.');
      }
    }
  } catch (error) {
    console.error('Login error:', error);
    document.getElementById('errorText').textContent = error.message || 'Invalid credentials';
    errorAlert.style.display = 'flex';
  } finally {
    loginBtn.disabled = false;
    btnText.style.display = 'inline-block';
    btnLoader.style.display = 'none';
  }
}

function togglePassword() {
  const passwordInput = document.getElementById('password');
  const toggleBtn = document.querySelector('.toggle-password i');
  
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
