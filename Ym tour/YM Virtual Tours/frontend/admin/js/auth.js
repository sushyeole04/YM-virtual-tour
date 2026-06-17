// Auth Guard for Admin Pages
document.addEventListener('DOMContentLoaded', async () => {
  await checkAuth();
  displayUserInfo();
});

async function checkAuth() {
  if (!isAuthenticated()) {
    window.location.href = 'login.html';
    return;
  }

  try {
    const response = await api.verifyToken();
    
    if (!response.success || response.data.user.role !== 'admin') {
      removeAuthToken();
      window.location.href = 'login.html';
    }
  } catch (error) {
    console.error('Auth verification failed:', error);
    removeAuthToken();
    window.location.href = 'login.html';
  }
}

function displayUserInfo() {
  const user = getUserData();
  if (user) {
    const nameElements = document.querySelectorAll('#adminName');
    nameElements.forEach(el => {
      el.textContent = user.username || 'Admin';
    });
  }
}

async function logout() {
  if (confirm('Are you sure you want to logout?')) {
    try {
      await api.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      window.location.href = 'login.html';
    }
  }
}
