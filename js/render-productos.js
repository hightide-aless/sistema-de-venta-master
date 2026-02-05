/**
 * Función única para renderizar cualquier categoría
 * @param {Array} productsList - El array (camisetas, shorts, etc.)
 */
function renderProducts(productsList) {
    const container = document.getElementById("producto-container");
    if (!container) return;

    container.innerHTML = ""; // Limpiar antes de renderizar

    productsList.forEach(product => {
        const card = document.createElement("div");
        card.classList = "tarjeta-producto";
        card.innerHTML = `
            <div class="product-ring"><img src="${product.img}" alt="${product.nombre}"></div>
            <h3>${product.nombre}</h3>
            <p>$ ${product.precio}</p>
            <button class="btn-add">Agregar al Carrito</button>
        `;
        
        card.querySelector(".btn-add").addEventListener("click", () => {
            const result = CartService.addToCart(product);
            if (result !== null && result !== undefined) {
                (window.showToast || function(m){ alert(m); })(`${product.nombre} añadido al carrito`,'success');
            }
        });

        container.appendChild(card);
    });
}