// Simple toast notification system. Exposes window.showToast(message, type='info', duration=3000)
(function(){
  function ensureContainer(){
    let c = document.getElementById('toast-container');
    if (!c) {
      c = document.createElement('div');
      c.id = 'toast-container';
      c.className = 'toast-container';
      document.body.appendChild(c);
    }
    return c;
  }

  function showToast(message, type='info', duration=3000){
    const container = ensureContainer();
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<div class="message">${message}</div>`;
    container.appendChild(t);
    // animate in
    requestAnimationFrame(() => t.classList.add('show'));

    const hide = () => {
      t.classList.remove('show');
      setTimeout(()=> t.remove(), 260);
    };

    if (duration > 0) setTimeout(hide, duration);

    t.addEventListener('click', hide);
    return t;
  }

  window.showToast = showToast;
})();
