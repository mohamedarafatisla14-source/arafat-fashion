const products = [
  {
    id: 1,
    category: "Femme",
    name: "Robe fluide",
    description: "Coupe légère et imprimé moderne pour toutes les occasions.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1520962910792-79fa6bc13e5f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    category: "Homme",
    name: "Jean slim indigo",
    description: "Jean premium avec stretch pour un confort quotidien.",
    price: 64.99,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    category: "Accessoires",
    name: "Sac à main minimaliste",
    description: "Format compact, finitions soignées et cuir synthétique durable.",
    price: 42.00,
    image: "https://images.unsplash.com/photo-1513021058351-6e1f126799b5?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    category: "Manteaux",
    name: "Trench beige",
    description: "Manteau élégant, parfait pour une silhouette structurée.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1520975919328-8fc763d05430?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    category: "Femme",
    name: "Blouse satinée",
    description: "Détail volanté et toucher doux, idéale pour le bureau.",
    price: 45.50,
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    category: "Homme",
    name: "Sweat à capuche",
    description: "Coupe moderne avec capuche doublée et poches spacieuses.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    category: "Accessoires",
    name: "Ceinture en cuir",
    description: "Finition mate et boucle discrète pour un look raffiné.",
    price: 24.00,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    category: "Manteaux",
    name: "Blazer tailored",
    description: "Coupe ajustée avec doublure contrastée, idéal pour le soir.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 9,
    category: "Voitures",
    name: "Coupé électrique",
    description: "Berline haut de gamme avec autonomie longue distance et intérieur luxe.",
    price: 45000.00,
    image: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 10,
    category: "Voitures",
    name: "SUV premium",
    description: "SUV spacieux, technologie embarquée et finition élégante.",
    price: 58900.00,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 11,
    category: "Voitures",
    name: "Roadster sport",
    description: "Performances dynamiques avec un design sportif et raffiné.",
    price: 72000.00,
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=700&q=80"
  }
];

const cart = new Map();
const productsContainer = document.getElementById("products");
const cartButton = document.getElementById("cart-button");
const cartCount = document.getElementById("cart-count");
const cartPanel = document.getElementById("cart-panel");
const closeCartButton = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-button");
const categoryButtons = Array.from(document.querySelectorAll(".category-button"));
const navToggle = document.getElementById("nav-toggle");
const siteHeader = document.querySelector(".site-header");
const navLinks = Array.from(document.querySelectorAll(".main-nav a"));

let activeCategory = "all";

function formatPrice(price) {
  return price.toFixed(2).replace(".", ",");
}

function updateCartCount() {
  const quantity = Array.from(cart.values()).reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = quantity;
}

function updateCartPanel() {
  cartItemsContainer.innerHTML = "";

  if (cart.size === 0) {
    cartItemsContainer.innerHTML = "<p>Votre panier est vide.</p>";
  } else {
    cart.forEach((item) => {
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";
      cartItem.innerHTML = `
        <div class="cart-item-info">
          <p class="cart-item-title">${item.name}</p>
          <p class="cart-item-qty">Quantité : ${item.quantity}</p>
          <p class="cart-item-price">${formatPrice(item.price * item.quantity)} €</p>
        </div>
        <button class="close-cart" data-id="${item.id}">Supprimer</button>
      `;
      cartItemsContainer.appendChild(cartItem);
    });
  }

  const total = Array.from(cart.values()).reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = formatPrice(total);
}

function toggleCartPanel(show) {
  cartPanel.classList.toggle("active", show);
  cartPanel.classList.toggle("hidden", !show);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = cart.get(productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.set(productId, { ...product, quantity: 1 });
  }

  updateCartCount();
  updateCartPanel();
}

function removeFromCart(productId) {
  cart.delete(productId);
  updateCartCount();
  updateCartPanel();
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <div class="product-details">
      <p class="eyebrow">${product.category}</p>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="product-meta">
        <span class="price">${formatPrice(product.price)} €</span>
        <button class="add-to-cart" data-id="${product.id}">Ajouter</button>
      </div>
    </div>
  `;

  return card;
}

function getFilteredProducts() {
  if (activeCategory === "all") {
    return products;
  }
  return products.filter((product) => product.category === activeCategory);
}

function renderProducts() {
  productsContainer.innerHTML = "";
  const filtered = getFilteredProducts();

  if (filtered.length === 0) {
    productsContainer.innerHTML = "<p>Aucun produit ne correspond à cette catégorie.</p>";
    return;
  }

  filtered.forEach((product) => {
    productsContainer.appendChild(createProductCard(product));
  });
}

function handleProductClick(event) {
  const button = event.target.closest(".add-to-cart");
  if (!button) return;
  const productId = Number(button.dataset.id);
  addToCart(productId);
}

function handleCartAction(event) {
  const button = event.target.closest(".close-cart");
  if (!button) return;
  const productId = Number(button.dataset.id);
  removeFromCart(productId);
}

function handleCheckout() {
  if (cart.size === 0) {
    alert("Votre panier est vide.");
    return;
  }

  cart.clear();
  updateCartCount();
  updateCartPanel();
  alert("Merci pour votre commande ! Nous vous contacterons bientôt.");
  toggleCartPanel(false);
}

function handleCategoryChange(event) {
  const button = event.target.closest(".category-button");
  if (!button) return;

  categoryButtons.forEach((btn) => btn.classList.remove("active"));
  button.classList.add("active");
  activeCategory = button.dataset.category;
  renderProducts();
}

renderProducts();
updateCartPanel();

productsContainer.addEventListener("click", handleProductClick);
cartButton.addEventListener("click", () => toggleCartPanel(true));
closeCartButton.addEventListener("click", () => toggleCartPanel(false));
cartItemsContainer.addEventListener("click", handleCartAction);
checkoutButton.addEventListener("click", handleCheckout);
categoryButtons.forEach((button) => button.addEventListener("click", handleCategoryChange));

function toggleMobileNav() {
  siteHeader.classList.toggle("nav-open");
}

function closeMobileNav() {
  siteHeader.classList.remove("nav-open");
}

navToggle.addEventListener("click", toggleMobileNav);
navLinks.forEach((link) => link.addEventListener("click", closeMobileNav));
