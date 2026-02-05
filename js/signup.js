document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signupForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name')?.value?.trim();
    const email = document.getElementById('email')?.value?.trim();
    const password = document.getElementById('password')?.value;
    const answer = document.getElementById('answer')?.value?.trim();

    if (!name || !email || !password || !answer) return (window.showToast || function(m){ alert(m); })('Complete todos los campos','warning');

    AuthService.register(name, email, password, answer);
  });
});
