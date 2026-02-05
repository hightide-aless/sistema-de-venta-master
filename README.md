<p align="center">
    <img alt="Street n Style" src="/assets/ui/logo.png" width="260" height="250" style="max-width: 100%;">
</p>

<div align="center">
    <h1 style="font-weight: bold;">👟 Street n Style</h1>
    <p><i>Frontend-only e-commerce demo / academic project</i></p>
</div>

**Street n Style** is a frontend e-commerce prototype implemented as a static website. It demonstrates a small but realistic shopping flow (product listing, search, cart, checkout form and simple client-side authentication) implemented with vanilla HTML, CSS and JavaScript. The codebase is intended for learning, prototyping, and as a starting point for small storefronts.

**Contents of this README**
- **Project summary:** what the project does and its scope.
- **Quick start:** how to run the site locally.
- **Architecture & key files:** explanation of folder structure and important scripts.
- **Feature details:** how major features work (cart, auth, search).
- **Development notes:** how to extend and debug the project.

**Quick Start**

Prerequisites: a modern web browser. Optionally, a simple static server (recommended for correct module/asset loading).

- Open `index.html` in your browser for a quick local preview.
- Or run a simple local server from the project root, for example:

```bash
# Python 3
python -m http.server 8000

# or using Node.js http-server (install with `npm i -g http-server`)
http-server -p 8000
```

Then open http://localhost:8000 in your browser.

**Project Structure and Key Files**

Top-level layout:

- `index.html` — home / entry page.
- `pages/` — HTML pages for cart, checkout and category listings (e.g., `cart.html`, `compra.html`, `login.html`).
- `css/` — styling split into `base.css`, `components.css`, `layout.css`, and page-specific styles in `pages/`.
- `images/`, `img/`, `assets/` — visual assets used across the site.
- `js/` — core application scripts:
    - `auth.js` — client-side authentication helpers (signup/login flows).
    - `cart.js`, `logica-carrito.js` — cart UI and business logic (add/remove items, totals).
    - `checkout.js` — checkout form handling.
    - `login.js`, `signup.js`, `reset.js` — user auth pages logic.
    - `render-productos.js`, `search.js` — rendering products and search features.
    - `toast.js` — lightweight notifications.
    - `user.js` — simple user session helpers.
- `js-articulos/` — category-specific product lists and helpers (e.g., `camisetas.js`, `chaquetas.js`, `pantalones.js`).

Files to review when changing behavior:

- `js/logica-carrito.js` — authoritative cart state (synchronizes with `localStorage`).
- `js/render-productos.js` and files in `js-articulos/` — product data and rendering.
- `js/search.js` — search index and filtering behavior.

**How major features work**

- Cart
    - The cart is maintained in `localStorage` so the user session persists across page reloads.
    - Adding/removing items updates the cart UI via DOM manipulation and recalculates totals in real time.
    - Cart operations are handled in `cart.js` and core state is in `logica-carrito.js`.

- Product rendering
    - Category product files in `js-articulos/` contain product arrays and image references.
    - `render-productos.js` reads those product definitions and injects HTML into listing pages.

- Search
    - `search.js` implements a client-side search with live suggestions and simple filtering logic.

- Authentication (client-side)
    - `signup.js` and `login.js` implement forms and basic validation. User data is stored client-side for demo purposes only (not secure for production).

**Development & Customization Notes**

- To add new products: extend the appropriate category file in `js-articulos/` and provide images in `assets/productos/` or `js-articulos/products-imgs/`.
- To change styles: edit `css/components.css` or page-specific CSS files in `css/pages/`.
- To add server-side functionality: replace the client-side auth and `localStorage` persistence with API calls to a backend. The current project is intentionally frontend-only.

**Testing and Debugging**

- Use the browser DevTools Console to inspect runtime errors and `localStorage` contents.
- Validate that image paths are correct (common issue when serving from a subpath).

**Security & Production Notes**

- This project stores user and cart data in the browser for demonstration. Do not use the current client-side authentication or storage approach in production.
- If you add a backend, secure authentication, payments, and server-side validation are required.

**Contributing**

- Fork the repository, create a feature branch, and open a pull request with a clear description of changes.
- Include screenshots or short videos for UI changes and list manual test steps.

**License**

No license file is present in this repository. Add a `LICENSE` if you intend to make the project public with a chosen license (e.g., MIT).

---

If you want, I can also:
- run the site locally and validate pages, or
- add a short CONTRIBUTING guide and a sample `LICENSE` file.
