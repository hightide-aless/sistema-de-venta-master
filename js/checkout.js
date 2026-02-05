document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('checkout-container');
  const summaryEl = document.getElementById('checkout-summary');
  const confirmBtn = document.getElementById('confirm-purchase');

  function renderSummary() {
    const items = CartService.getProducts();
    if (!summaryEl) return;
    if (!items || items.length === 0) {
      summaryEl.innerHTML = '<p>No hay productos en el carrito.</p>';
      if (confirmBtn) confirmBtn.disabled = true;
      return;
    }
    let html = '<ul style="list-style:none;padding:0;">';
    let total = 0;
    items.forEach(i => {
      const qty = i.cantidad || 1;
      total += (i.precio || 0) * qty;
      html += `<li style="margin-bottom:8px;"><strong>${i.nombre}</strong> x ${qty} — $${((i.precio||0)*qty).toFixed(2)}</li>`;
    });
    html += `</ul><p style="margin-top:8px;"><strong>Total: $${total.toFixed(2)}</strong></p>`;
    summaryEl.innerHTML = html;
  }

  if (!container) return;

  // ensure user is logged in
  try {
    if (window.AuthService && AuthService.isLoggedIn && !AuthService.isLoggedIn()) {
      (window.showToast || function(m){ alert(m); })('Debes iniciar sesión para finalizar la compra','warning');
      window.location.href = '/pages/login.html';
      return;
    }
  } catch (e) {}

  renderSummary();

  confirmBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    // simple validation: require name and payment fields
    const name = document.getElementById('checkout-name')?.value?.trim();
    const card = document.getElementById('checkout-card')?.value?.trim();
    if (!name || !card) return (window.showToast || function(m){ alert(m); })('Complete los datos de pago','warning');

    // process (simulate)
    const items = CartService.getProducts();
    if (!items || items.length === 0) return (window.showToast || function(m){ alert(m); })('Carrito vacío','info');

    // Clear cart and show in-page success modal
    CartService.saveProducts([]);
    (window.showToast || function(m){ alert(m); })('Compra realizada con éxito','success');

    const modal = document.getElementById('purchase-modal');
    const continueBtn = document.getElementById('modal-continue');
    if (modal) {
      modal.classList.remove('hidden');
      // allow CSS animation
      requestAnimationFrame(() => modal.classList.add('show'));
      modal.setAttribute('aria-hidden', 'false');
    }

    if (continueBtn) {
      continueBtn.addEventListener('click', (ev) => {
        ev.preventDefault();
        window.location.href = '/index.html';
      });
    }
  });
});
