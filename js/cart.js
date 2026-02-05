document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('producto-container');
  const carritoVacio = document.getElementById('carrito-vacio');
  const unidadesEl = document.getElementById('unidades');
  const precioEl = document.getElementById('precio');
  const comprarBtn = document.getElementById('comprar-btn');
  const totalesAside = document.getElementById('totales');

  function render() {
    const items = CartService.getProducts();
    container.innerHTML = '';
    if (!items || items.length === 0) {
      carritoVacio.style.display = 'block';
      unidadesEl.innerText = '0';
      precioEl.innerText = '0.00';
      return;
    }
    carritoVacio.style.display = 'none';

    let totalUnidades = 0;
    let totalPrecio = 0;

    items.forEach(item => {
      const card = document.createElement('div');
      // mark as cart row so cart-specific styles apply
      card.className = 'tarjeta-producto cart-row';
      card.style.flexDirection = 'row';
      card.style.alignItems = 'center';
      card.style.gap = '1rem';
      card.innerHTML = `
        <div class="product-ring"><img src="${item.img}" alt="${item.nombre}"></div>
        <div style="flex:1;text-align:left;">
          <h3 style="margin:0">${item.nombre}</h3>
          <p style="margin:4px 0">Cantidad: <strong>${item.cantidad || 1}</strong></p>
          <p style="margin:4px 0">Precio unitario: $ ${Number(item.precio).toFixed(2)}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <button class="btn-form" data-remove="${item.id}" style="background:#ff4d4d;">Eliminar</button>
        </div>
      `;

      card.querySelector('[data-id]')?.addEventListener('click', (e) => {
        const id = Number(e.currentTarget.dataset.id);
        // decrement quantity via removeFromCart (it reduces or removes)
        CartService.removeFromCart(id);
        render();
      });

      card.querySelector('[data-remove]')?.addEventListener('click', (e) => {
        const id = Number(e.currentTarget.dataset.remove);
        // remove all quantities
        let items = CartService.getProducts();
        items = items.filter(p => p.id !== id);
        CartService.saveProducts(items);
        render();
      });

      container.appendChild(card);

      totalUnidades += item.cantidad || 1;
      totalPrecio += (item.precio || 0) * (item.cantidad || 1);
    });

    unidadesEl.innerText = totalUnidades;
    precioEl.innerText = totalPrecio.toFixed(2);
  }

  document.getElementById('reiniciar')?.addEventListener('click', () => {
    CartService.saveProducts([]);
    render();
  });

  // If user is not logged in, block cart usage and show message
    try {
      if (!(window.AuthService && AuthService.isLoggedIn ? AuthService.isLoggedIn() : localStorage.getItem('loggedIn') === 'true')) {
        carritoVacio.style.display = 'block';
        carritoVacio.innerHTML = 'Debes iniciar sesión para usar el carrito.<br><br><a class="btn-form" href="/pages/login.html">Iniciar sesión</a>';
        unidadesEl.innerText = '0';
        precioEl.innerText = '0.00';
        if (totalesAside) totalesAside.style.display = 'none';
        const reiniciarBtn = document.getElementById('reiniciar');
        if (reiniciarBtn) reiniciarBtn.disabled = true;

        if (comprarBtn) {
          comprarBtn.addEventListener('click', (e) => {
            e.preventDefault();
            (window.showToast || function(m){ alert(m); })('Debes iniciar sesión para comprar.','warning');
            window.location.href = '/pages/login.html';
          });
        }

        return;
      }
    } catch (e) {
      if (localStorage.getItem('loggedIn') !== 'true') {
        carritoVacio.style.display = 'block';
        carritoVacio.innerHTML = 'Debes iniciar sesión para usar el carrito.<br><br><a class="btn-form" href="/pages/login.html">Iniciar sesión</a>';
        unidadesEl.innerText = '0';
        precioEl.innerText = '0.00';
        if (totalesAside) totalesAside.style.display = 'none';
        const reiniciarBtn = document.getElementById('reiniciar');
        if (reiniciarBtn) reiniciarBtn.disabled = true;

        if (comprarBtn) {
          comprarBtn.addEventListener('click', (e) => {
            e.preventDefault();
            (window.showToast || function(m){ alert(m); })('Debes iniciar sesión para comprar.','warning');
            window.location.href = '/pages/login.html';
          });
        }

        return;
      }
    }
    render();
});
