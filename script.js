document.addEventListener("DOMContentLoaded", function () {
  const products = {
    lingerie: [
      {
        id: 1,
        name: "Conjunto Renda Elegante",
        price: "R$ 89,90",
        image: "https://placehold.co/300x400?text=Lingerie+1",
      },
      {
        id: 2,
        name: "Sutiã Algodão Conforto",
        price: "R$ 65,00",
        image: "https://placehold.co/300x400?text=Lingerie+2",
      },
      {
        id: 3,
        name: "Calcinha Floral Charmosa",
        price: "R$ 49,90",
        image: "https://placehold.co/300x400?text=Lingerie+3",
      },
      {
        id: 4,
        name: "Conjunto Noite Romântica",
        price: "R$ 109,90",
        image: "https://placehold.co/300x400?text=Lingerie+4",
      },
    ],
    infantil: [
      {
        id: 5,
        name: "Vestido Florido Infantil",
        price: "R$ 79,90",
        image: "https://placehold.co/300x400?text=Infantil+1",
      },
      {
        id: 6,
        name: "Conjunto Moletom Macio",
        price: "R$ 89,00",
        image: "https://placehold.co/300x400?text=Infantil+2",
      },
      {
        id: 7,
        name: "Camiseta Brincadeira",
        price: "R$ 39,90",
        image: "https://placehold.co/300x400?text=Infantil+3",
      },
      {
        id: 8,
        name: "Saia e Blusa Coordenado",
        price: "R$ 69,90",
        image: "https://placehold.co/300x400?text=Infantil+4",
      },
    ],
  };

  const productGrid = document.getElementById("product-grid");
  const tabLingerie = document.getElementById("tab-lingerie");
  const tabInfantil = document.getElementById("tab-infantil");

  let activeCategory = "lingerie";

  function renderProducts(category) {
    productGrid.innerHTML = "";
    products[category].forEach((product) => {
      const card = document.createElement("div");
      card.className =
        "bg-white rounded-lg shadow-md overflow-hidden transform transition-transform hover:scale-105 hover:shadow-xl";
      card.innerHTML = `
        <img src="${product.image}" alt="${
        product.name
      }" class="w-full h-64 object-cover" />
        <div class="p-4">
          <h3 class="font-semibold text-lg mb-1">${product.name}</h3>
          <p class="text-pink-600 font-bold">${product.price}</p>
        </div>
      `;
      productGrid.appendChild(card);
    });
  }

  // Event listeners para abas
  tabLingerie.addEventListener("click", () => {
    activeCategory = "lingerie";
    tabLingerie.classList.remove("bg-gray-200", "text-gray-700");
    tabLingerie.classList.add("bg-pink-500", "text-white");
    tabInfantil.classList.remove("bg-pink-500", "text-white");
    tabInfantil.classList.add("bg-gray-200", "text-gray-700");
    renderProducts(activeCategory);
  });

  tabInfantil.addEventListener("click", () => {
    activeCategory = "infantil";
    tabInfantil.classList.remove("bg-gray-200", "text-gray-700");
    tabInfantil.classList.add("bg-pink-500", "text-white");
    tabLingerie.classList.remove("bg-pink-500", "text-white");
    tabLingerie.classList.add("bg-gray-200", "text-gray-700");
    renderProducts(activeCategory);
  });

  // Scroll para produtos
  document.getElementById("scrollToProducts").addEventListener("click", () => {
    document.getElementById("products-section").scrollIntoView({ behavior: "smooth" });
  });

  // Render inicial
  renderProducts(activeCategory);
});