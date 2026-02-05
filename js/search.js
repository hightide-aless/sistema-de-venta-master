document.addEventListener("DOMContentLoaded", () => {
  const searchIcon = document.getElementById("search-icon");
  const searchBar = document.getElementById("search-bar");
  const searchInput = document.getElementById("search-input");
  const searchButton = document.getElementById("search-button");
  const dropdown = document.createElement("div");
  dropdown.style.position = "absolute";
  dropdown.style.zIndex = "100";
  dropdown.style.backgroundColor = "#fff";
  dropdown.style.border = "2px solid #d6d1d1";
  dropdown.style.borderRadius = "5px";
  dropdown.style.padding = "10px";
  dropdown.style.display = "none";
  dropdown.id = "dropdown-options";

  document.body.appendChild(dropdown); // todo esto debe hacerse de ultimo

  const searchItems = [
    { name: "Gorras", url: "pages/articulos/gorras.html" },
    { name: "Camisetas", url: "/html/camisetas" },
    { name: "Chaquetas", url: "/html/chaquetas" },
    { name: "Pantalones", url: "/html/pantalones" },
    { name: "Shorts", url: "/html/shorts" },
    { name: "Zapatos", url: "/html/zapatos" },
    { name: "Faldas", url: "/html/faldas" },
    { name: "Joyería", url: "/html/joyeria" },
    { name: "Gafas", url: "/html/gafas" },
  ];

  searchIcon.addEventListener("click", (e) => {
    e.preventDefault();
    if (searchBar.classList.contains("hidden")) {
      searchBar.classList.remove("hidden");
      searchBar.classList.add("show");
      searchInput.focus();
    } else {
      searchBar.classList.remove("show");
      searchBar.classList.add("hidden");
    }
    searchInput.value = ""; 
  });

  searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    dropdown.innerHTML = ""; 
    dropdown.style.display = "none";

    if (searchTerm) {
      const foundItems = searchItems.filter(item =>
        item.name.toLowerCase().includes(searchTerm)
      );

      if (foundItems.length > 0) {
        dropdown.style.display = "block";
        dropdown.style.left = `${searchInput.getBoundingClientRect().left}px`;
        dropdown.style.top = `${searchInput.getBoundingClientRect().bottom + window.scrollY}px`;

        foundItems.forEach(item => {
          const option = document.createElement("div");
          option.textContent = item.name;
          option.style.cursor = "pointer";
          option.style.padding = "5px";
          option.style.borderBottom = "1px solid #eee";

          option.addEventListener("click", () => {
            window.location.href = item.url; 
          });

          dropdown.appendChild(option);
        });
      }
    }
  });

  searchButton.addEventListener("click", (e) => {
    e.preventDefault();
    const searchTerm = searchInput.value.toLowerCase().trim();

    if (!searchTerm) {
      (window.showToast || function(m){ alert(m); })('Por favor, escribe algo en el campo de búsqueda.','warning');
      return;
    }

    const foundItem = searchItems.find(item =>
      item.name.toLowerCase() === searchTerm
    );

    if (foundItem) {
      window.location.href = foundItem.url;
    } else {
      (window.showToast || function(m){ alert(m); })('El artículo que buscas no existe. Intenta nuevamente.','info');
    }
    searchInput.value = ""; 
  });

  document.addEventListener("click", (e) => {
    if (!searchBar.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });
});
