(function(){
  function CrearTarjetaProductosInicio(productos){
    const contenedorTarjetas = document.getElementById("producto-container");
    if(!contenedorTarjetas) return;
    productos.forEach(producto => {
      const nuevoArticulo = document.createElement("div");
      nuevoArticulo.className = "tarjeta-producto";
      const format = v => (Number(v).toFixed(2));
      const priceHtml = producto.originalPrecio ?
        `<p><span class="old-price" style="text-decoration:line-through;color:#888;margin-right:8px;">$ ${format(producto.originalPrecio)}</span><span class="new-price">$ ${format(producto.precio)}</span></p>` :
        `<p>$ ${format(producto.precio)}</p>`;

      nuevoArticulo.innerHTML = `
      <div class="product-ring"><img src="${producto.img}" alt="${producto.nombre}"></div>
      <h3>${producto.nombre}</h3>
      ${priceHtml}
      <button>Agregar al Carrito</button>
      `;
      contenedorTarjetas.appendChild(nuevoArticulo);
      const btn = nuevoArticulo.getElementsByTagName("button")[0];
      if(btn) btn.addEventListener("click", ()=> {
        if(typeof agregarAlCarrito === 'function') agregarAlCarrito(producto);
      });
    });
  }
  window.CrearTarjetaProductosInicio = CrearTarjetaProductosInicio;
})();
