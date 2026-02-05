document.addEventListener('DOMContentLoaded', () => {
  // If already logged in, prevent going back to login page
  try {
    if (window.AuthService && AuthService.isLoggedIn && AuthService.isLoggedIn()) {
      (window.showToast || function(m){ alert(m); })('sesión iniciada','info');
      setTimeout(() => window.location.href = '/index.html', 400);
      return;
    }
  } catch (e) {}

  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email')?.value?.trim();
    const password = document.getElementById('password')?.value;
    if (!email || !password) return (window.showToast || function(m){ alert(m); })('Complete los campos','warning');
    AuthService.login(email, password);
  });
});
