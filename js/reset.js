document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('resetPasswordForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email')?.value?.trim();
    const answer = document.getElementById('answer')?.value?.trim();
    const newPassword = document.getElementById('newPassword')?.value;

    if (!email || !answer || !newPassword) return (window.showToast || function(m){ alert(m); })('Complete todos los campos','warning');

    AuthService.resetPassword(email, answer, newPassword);
  });
});
