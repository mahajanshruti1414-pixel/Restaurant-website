const dishes = [
  {
    name: "Burrata & Heirloom",
    category: "Starters",
    description: "Creamy burrata, ripe tomatoes, basil oil, and grilled sourdough.",
    price: 12,
    emoji: "🍅",
    badge: "Guest favorite",
    meta: "Vegetarian · 10 min",
    background: "#f0e5d7"
  },
  {
    name: "Crispy Calamari",
    category: "Starters",
    description: "Lightly fried calamari with lemon, herbs, and house marinara.",
    price: 14,
    emoji: "🦑",
    badge: "",
    meta: "Seafood · 12 min",
    background: "#e7e9dc"
  },
  {
    name: "Wild Mushroom Pasta",
    category: "Mains",
    description: "Hand-cut ribbons, wild mushrooms, parmesan, and fresh thyme.",
    price: 22,
    emoji: "🍝",
    badge: "House made",
    meta: "Vegetarian · 18 min",
    background: "#e9e4d8"
  },
  {
    name: "Herb Roast Chicken",
    category: "Mains",
    description: "Golden roast chicken, lemon jus, and market garden vegetables.",
    price: 26,
    emoji: "🍗",
    badge: "",
    meta: "Gluten free · 22 min",
    background: "#eee2d5"
  },
  {
    name: "Garden Green Bowl",
    category: "Mains",
    description: "Avocado, quinoa, crisp greens, pickled onion, and tahini dressing.",
    price: 18,
    emoji: "🥗",
    badge: "Plant based",
    meta: "Vegan · 14 min",
    background: "#e3eadc"
  },
  {
    name: "Lemon Olive Cake",
    category: "Desserts",
    description: "Soft citrus cake with whipped mascarpone and seasonal berries.",
    price: 10,
    emoji: "🍰",
    badge: "Baked today",
    meta: "Vegetarian · 5 min",
    background: "#f1e7d8"
  },
  {
    name: "Dark Chocolate Mousse",
    category: "Desserts",
    description: "Silky dark chocolate, toasted hazelnut, and a pinch of sea salt.",
    price: 11,
    emoji: "🍫",
    badge: "",
    meta: "Gluten free · 5 min",
    background: "#e8dfd8"
  },
  {
    name: "Honey Lavender Fizz",
    category: "Drinks",
    description: "Sparkling lemonade with wildflower honey and a hint of lavender.",
    price: 7,
    emoji: "🍹",
    badge: "House favorite",
    meta: "Non-alcoholic · 3 min",
    background: "#e4e9dc"
  },
  {
    name: "Cold Brew Tonic",
    category: "Drinks",
    description: "Slow-steeped coffee over citrus tonic with an orange twist.",
    price: 6,
    emoji: "🥤",
    badge: "",
    meta: "House made · 3 min",
    background: "#e9e3da"
  }
];

const categories = ["All", ...new Set(dishes.map((dish) => dish.category))];
const categoryList = document.querySelector("#category-list");
const menuGrid = document.querySelector("#menu-grid");
const menuSearch = document.querySelector("#menu-search");
const menuCount = document.querySelector("#menu-count");
const emptyState = document.querySelector("#empty-state");
const cartCount = document.querySelector("#cart-count");
const toast = document.querySelector("#toast");

let activeCategory = "All";
let orderCount = 0;
let toastTimeout;

function renderCategories() {
  categoryList.innerHTML = categories.map((category) => `
    <button
      class="category-button${category === activeCategory ? " is-active" : ""}"
      type="button"
      aria-pressed="${category === activeCategory}"
      data-category="${category}"
    >${category}</button>
  `).join("");
}

function renderMenu() {
  const searchTerm = menuSearch.value.trim().toLowerCase();
  const visibleDishes = dishes.filter((dish) => {
    const matchesCategory = activeCategory === "All" || dish.category === activeCategory;
    const matchesSearch = `${dish.name} ${dish.description} ${dish.category}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  menuGrid.innerHTML = visibleDishes.map((dish) => `
    <article class="dish-card">
      <div class="dish-art" style="--art-bg: ${dish.background}">
        ${dish.badge ? `<span class="dish-badge">${dish.badge}</span>` : ""}
        <span class="dish-emoji" role="img" aria-label="${dish.name}">${dish.emoji}</span>
      </div>
      <div class="dish-content">
        <div class="dish-topline">
          <h3 class="dish-name">${dish.name}</h3>
          <span class="dish-price">$${dish.price}</span>
        </div>
        <p class="dish-description">${dish.description}</p>
        <div class="dish-bottom">
          <span class="dish-meta">${dish.meta}</span>
          <button class="add-button" type="button" data-dish="${dish.name}" aria-label="Add ${dish.name} to your order">Add +</button>
        </div>
      </div>
    </article>
  `).join("");

  menuCount.textContent = `${visibleDishes.length} ${visibleDishes.length === 1 ? "dish" : "dishes"}`;
  emptyState.hidden = visibleDishes.length > 0;
  menuGrid.hidden = visibleDishes.length === 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  renderCategories();
  renderMenu();
});

menuSearch.addEventListener("input", renderMenu);

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-dish]");
  if (!button) return;

  orderCount += 1;
  cartCount.textContent = orderCount;
  showToast(`${button.dataset.dish} added to your order`);
});

document.querySelector("#order-button").addEventListener("click", () => {
  showToast(orderCount ? `${orderCount} ${orderCount === 1 ? "item" : "items"} in your order` : "Your order is empty for now");
});

renderCategories();
renderMenu();