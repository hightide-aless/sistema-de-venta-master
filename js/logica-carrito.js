/* Lógica centralizada del carrito */
const CartService = {
    getProducts() {
        return JSON.parse(localStorage.getItem("articulos")) || [];
    },

    saveProducts(products) {
        localStorage.setItem("articulos", JSON.stringify(products));
        this.updateBadge();
    },

    addToCart(product) {
        // Require active session to add items to cart
        try {
            if (window.AuthService && typeof AuthService.isLoggedIn === 'function') {
                if (!AuthService.isLoggedIn()) {
                    (window.showToast || function(m){ alert(m); })('Debes iniciar sesión para usar el carrito. Redirigiendo al login...','warning');
                    window.location.href = '/pages/login.html';
                    return null;
                }
            } else {
                    if (localStorage.getItem('loggedIn') !== 'true') {
                    (window.showToast || function(m){ alert(m); })('Debes iniciar sesión para usar el carrito. Redirigiendo al login...','warning');
                    window.location.href = '/pages/login.html';
                    return null;
                }
            }
        } catch (e) {
            if (localStorage.getItem('loggedIn') !== 'true') {
                (window.showToast || function(m){ alert(m); })('Debes iniciar sesión para usar el carrito. Redirigiendo al login...','warning');
                window.location.href = '/pages/login.html';
                return null;
            }
        }

        const memory = this.getProducts();
        const index = memory.findIndex(p => p.id === product.id);
        
        if (index === -1) {
            memory.push({ ...product, cantidad: 1 });
        } else {
            memory[index].cantidad++;
        }
        
        this.saveProducts(memory);
        return index === -1 ? 1 : memory[index].cantidad;
    },

    removeFromCart(productId) {
        let memory = this.getProducts();
        const index = memory.findIndex(p => p.id === productId);
        
        if (index !== -1) {
            if (memory[index].cantidad > 1) {
                memory[index].cantidad--;
            } else {
                memory.splice(index, 1);
            }
        }
        
        this.saveProducts(memory);
    },

    updateBadge() {
        const badge = document.getElementById("cuenta-carrito");
        if (badge) {
            const total = this.getProducts().reduce((acc, p) => acc + p.cantidad, 0);
            badge.innerText = total;
        }
    }
};

// Inicializar el contador al cargar cualquier página
document.addEventListener('DOMContentLoaded', () => CartService.updateBadge());

// Global helper used by legacy article scripts (agregarAlCarrito)
window.agregarAlCarrito = function(product) {
    try {
        const result = CartService.addToCart(product);
        if (result !== null && result !== undefined) {
            (window.showToast || function(m){ alert(m); })(`${product.nombre} añadido al carrito`,'success');
        }
    } catch (e) {
        (window.showToast || function(m){ alert(m); })('Error al añadir al carrito','error');
    }
};