document.addEventListener('DOMContentLoaded', () => {
  function createUserNode(user) {
    const wrapper = document.createElement('div');
    wrapper.style.display = 'inline-flex';
    wrapper.style.alignItems = 'center';
    wrapper.style.gap = '8px';

    const name = document.createElement('span');
    name.className = 'user-name';
    name.textContent = user.name || user.email;
    name.style.color = 'inherit';
    name.style.fontWeight = '700';

    const logoutBtn = document.createElement('button');
    logoutBtn.className = 'action-btn';
    logoutBtn.textContent = 'Cerrar sesión';
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AuthService) AuthService.logout();
      (window.showToast || function(m){ alert(m); })('Sesión cerrada','info');
    });

    wrapper.appendChild(name);
    wrapper.appendChild(logoutBtn);
    return wrapper;
  }

  try {
    const headerActions = document.querySelector('.header-actions');
    if (!headerActions) return;

    const profileLink = headerActions.querySelector('a.action-btn');

    if (window.AuthService && AuthService.isLoggedIn && AuthService.isLoggedIn()) {
      const user = AuthService.getCurrentUser() || JSON.parse(localStorage.getItem('login_success') || 'null');
      // show user name next to the profile icon
      const nameSpan = document.createElement('span');
      nameSpan.className = 'user-name';
      nameSpan.textContent = (user && (user.name || user.email)) || 'Usuario';
      nameSpan.style.marginLeft = '6px';
      nameSpan.style.fontWeight = '700';
      nameSpan.style.color = 'inherit';

      if (profileLink) {
        // insert name after profile link
        profileLink.after(nameSpan);
      } else {
        headerActions.insertBefore(nameSpan, headerActions.firstChild);
      }

      const logoutBtn = document.createElement('button');
      logoutBtn.className = 'action-btn';
      logoutBtn.textContent = 'Cerrar sesión';
      logoutBtn.style.marginLeft = '8px';
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (window.AuthService) AuthService.logout();
        (window.showToast || function(m){ alert(m); })('Sesión cerrada','info');
      });
      if (profileLink) profileLink.after(logoutBtn);
      // Prevent the profile link from navigating back to login while logged in
      if (profileLink) {
        profileLink.dataset.origHref = profileLink.getAttribute('href') || '';
        profileLink.setAttribute('href', '#');
        profileLink.addEventListener('click', (ev) => {
          ev.preventDefault();
          (window.showToast || function(m){ alert(m); })('Ya has iniciado sesión','info');
        });
      }
    } else {
      // ensure profile link points to login
      if (profileLink) profileLink.href = '/pages/login.html';
    }
  } catch (e) {
    // noop
  }
});
