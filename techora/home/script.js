 // Hero click pop/wiggle motion controller
function triggerHeroMotion(el) {
  if (!el) return;
  el.classList.remove('hero-pop-active');
  void el.offsetWidth;
  el.classList.add('hero-pop-active');
  setTimeout(() => {
    el.classList.remove('hero-pop-active');
  }, 600);
}

const PRODUCTS = [
  {
    id: 1,
    name: "Pulse Ultra Smartwatch",
    category: "Watches",
    badge: "New",
    rating: "4.9",
    reviews: "1.4k reviews",
    price: 199,
    featured: true,
    deal: true,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=700&q=85",
    bg: "#f7f7f8",
    description: "Always-on AMOLED edge-to-edge display, 7-day battery life, GPS fitness tracking, and instant message notifications."
  },
  {
    id: 2,
    name: "Silence ANC Max",
    category: "Audio",
    badge: "Hot",
    rating: "4.9",
    reviews: "2.3k reviews",
    price: 249,
    featured: true,
    deal: true,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    bg: "#c7b1a5",
    description: "Studio-grade hybrid Active Noise Cancellation, plush memory-foam earcups, and 40 hours of wireless playback."
  },
  {
    id: 3,
    name: "Buds Air Pro",
    category: "Audio",
    badge: "Hot",
    rating: "4.8",
    reviews: "2.0k reviews",
    price: 129,
    featured: true,
    deal: true,
    image: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?auto=format&fit=crop&w=700&q=85",
    bg: "#ebeaee",
    description: "Adaptive transparency mode, spatial audio, sweat resistance, and pocket-sized MagSafe wireless charging case."
  },
  {
    id: 4,
    name: "Boom Portable Speaker",
    category: "Audio",
    badge: "Hot",
    rating: "4.7",
    reviews: "1.5k reviews",
    price: 79,
    featured: true,
    deal: true,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
    bg: "#d5dce2",
    description: "360-degree punchy bass, IPX7 waterproof fabric shell, and 16 hours of non-stop outdoor battery."
  },
  {
    id: 5,
    name: "Apex Titan Watch 2",
    category: "Watches",
    badge: "New",
    rating: "4.8",
    reviews: "890 reviews",
    price: 229,
    featured: false,
    deal: true,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=700&q=85",
    bg: "#e6ebf0",
    description: "Aerospace aluminum case, blood oxygen & heart rate sensors, and 100+ built-in workout modes."
  },
  {
    id: 6,
    name: "Nova X15 Pro Phone",
    category: "Phones",
    badge: "New",
    rating: "4.9",
    reviews: "3.1k reviews",
    price: 799,
    featured: false,
    deal: false,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85",
    bg: "#f2f3f5",
    description: "120Hz ProMotion OLED display, triple 50MP night camera system, and all-day fast-charging battery."
  },
  {
    id: 7,
    name: "Lumix Mirrorless Alpha",
    category: "Cameras",
    badge: "Hot",
    rating: "4.8",
    reviews: "640 reviews",
    price: 649,
    featured: false,
    deal: true,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85",
    bg: "#ececec",
    description: "Compact 24.2MP full-frame sensor with 4K 60fps video and real-time eye autofocus for creators."
  },
  {
    id: 8,
    name: "Slim Aluminum Keyboard",
    category: "Accessories",
    badge: "New",
    rating: "4.7",
    reviews: "920 reviews",
    price: 89,
    featured: false,
    deal: true,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85",
    bg: "#f4f2ef",
    description: "Ultra-thin wireless scissor-switch keyboard with multi-device Bluetooth pairing and USB-C recharge."
  }
];

let activeCategory = "Featured";
let showAll = false;
let searchQuery = "";
let dealsOnly = false;
let cart = JSON.parse(localStorage.getItem("techora_cart") || "[]");

function saveCart() {
  localStorage.setItem("techora_cart", JSON.stringify(cart));
  updateCartBadge();
  renderCartItems();
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cart-badge");
  if (count > 0) {
    badge.textContent = count;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  const titleEl = document.getElementById("collection-title");
  const subtitleEl = document.getElementById("collection-subtitle");
  const resetBtn = document.getElementById("reset-filter-btn");
  const viewAllBtn = document.getElementById("view-all-btn");

  let filtered = [...PRODUCTS];

  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
    titleEl.textContent = `Search results for "${searchQuery}"`;
    subtitleEl.textContent = `${filtered.length} product(s) found`;
    resetBtn.classList.remove("hidden");
  } else if (dealsOnly) {
    filtered = filtered.filter((p) => p.deal);
    titleEl.textContent = "Season Sale Deals (Up to 35% OFF)";
    subtitleEl.textContent = "Limited stock deals selected for you";
    resetBtn.classList.remove("hidden");
  } else if (activeCategory !== "Featured") {
    filtered = filtered.filter((p) => p.category === activeCategory);
    titleEl.textContent = `${activeCategory} collection`;
    subtitleEl.textContent = `Showing all ${filtered.length} ${activeCategory.toLowerCase()} products`;
    resetBtn.classList.remove("hidden");
  } else if (showAll) {
    titleEl.textContent = "All products";
    subtitleEl.textContent = "Explore our complete smart gadget catalog";
    resetBtn.classList.remove("hidden");
    viewAllBtn.textContent = "Show featured only";
  } else {
    filtered = filtered.filter((p) => p.featured);
    titleEl.textContent = "Featured collection";
    subtitleEl.textContent = "Hand-picked favorites from our customers";
    resetBtn.classList.add("hidden");
    viewAllBtn.textContent = "View all products →";
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-12 bg-[#f5f5f6] rounded-[24px]">
        <p class="font-bold text-[#0d0d0d] text-base mb-1">No products matched your filter</p>
        <p class="text-xs text-gray-500 mb-4">Try clearing your search or browsing another category.</p>
        <button onclick="resetFilters()" class="px-5 py-2 rounded-full bg-[#0d0d0d] text-white text-xs font-semibold">Show Featured Products</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (product) => `
      <div class="group flex flex-col">
        <div
          onclick="openProductModal(${product.id})"
          style="background-color: ${product.bg};"
          class="relative h-[240px] rounded-[22px] overflow-hidden cursor-pointer mb-3.5 flex items-center justify-center"
        >
          <span class="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-[#ef532f] text-white text-[11px] font-bold leading-none">
            ${product.badge}
          </span>
          <span class="absolute top-3.5 right-3.5 z-10 px-3 py-1 rounded-full bg-white/95 text-[#0d0d0d] text-[11px] font-semibold leading-none shadow-2xs">
            ${product.category}
          </span>
          <img
            src="${product.image}"
            alt="${product.name}"
            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        </div>

        <h3
          onclick="openProductModal(${product.id})"
          class="font-bold text-[15px] text-[#0d0d0d] hover:text-[#ef532f] cursor-pointer transition truncate"
        >
          ${product.name}
        </h3>

        <div class="flex items-center justify-between mt-1 mb-3.5">
          <div class="flex items-center gap-1 text-[12px] text-gray-500">
            <span class="text-[#f59e0b]">★</span>
            <span class="font-semibold text-gray-700">${product.rating}</span>
            <span class="text-gray-400">(${product.reviews})</span>
          </div>
          <span class="font-extrabold text-[17px] text-[#0d0d0d]">$${product.price}</span>
        </div>

        <div class="grid grid-cols-2 gap-2.5 mt-auto">
          <button
            onclick="addToCart(${product.id})"
            class="py-2.5 px-3 rounded-full border border-gray-200 bg-white text-[12.5px] font-semibold text-[#0d0d0d] hover:bg-gray-100 transition"
          >
            Add to Cart
          </button>
          <button
            onclick="openProductModal(${product.id})"
            class="py-2.5 px-3 rounded-full bg-[#0d0d0d] text-white text-[12.5px] font-semibold hover:bg-black/85 transition"
          >
            View
          </button>
        </div>
      </div>
    `
    )
    .join("");
}

function filterByCategory(cat) {
  activeCategory = cat;
  showAll = false;
  dealsOnly = false;
  searchQuery = "";
  document.getElementById("search-input").value = "";
  renderProducts();
  document.getElementById("featured-section").scrollIntoView({ behavior: "smooth" });
}

function toggleViewAllProducts(forceAll = null) {
  activeCategory = "Featured";
  dealsOnly = false;
  searchQuery = "";
  showAll = forceAll !== null ? forceAll : !showAll;
  renderProducts();
}

function filterDeals() {
  dealsOnly = true;
  activeCategory = "Featured";
  showAll = false;
  renderProducts();
  document.getElementById("featured-section").scrollIntoView({ behavior: "smooth" });
}

function resetFilters() {
  activeCategory = "Featured";
  showAll = false;
  dealsOnly = false;
  searchQuery = "";
  document.getElementById("search-input").value = "";
  renderProducts();
}

function setNavTab(tab) {
  if (tab === "Home") {
    resetFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (tab === "Shop") {
    toggleViewAllProducts(true);
    document.getElementById("featured-section").scrollIntoView({ behavior: "smooth" });
  } else if (tab === "Watches" || tab === "Audio") {
    filterByCategory(tab);
  }
}

function toggleSearchBar() {
  const bar = document.getElementById("search-bar-container");
  bar.classList.toggle("hidden");
  if (!bar.classList.contains("hidden")) {
    document.getElementById("search-input").focus();
  }
}

function handleSearch(val) {
  searchQuery = val;
  renderProducts();
  if (val.trim().length > 0) {
    document.getElementById("featured-section").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function clearSearch() {
  searchQuery = "";
  document.getElementById("search-input").value = "";
  renderProducts();
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  showToast(`Added "${product.name}" to cart`);
}

function updateItemQty(productId, delta) {
  const idx = cart.findIndex((item) => item.id === productId);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
}

function renderCartItems() {
  const container = document.getElementById("cart-items-container");
  const totalEl = document.getElementById("cart-total");
  const shippingEl = document.getElementById("cart-shipping");

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center py-14">
        <div class="w-12 h-12 rounded-full bg-[#f3f3f4] flex items-center justify-center mb-3 text-gray-500">🛍️</div>
        <p class="font-bold text-sm text-[#0d0d0d]">Your cart is empty</p>
        <p class="text-xs text-gray-400 mt-1 max-w-[220px]">Pick some smart gadgets from the store to get started.</p>
      </div>
    `;
    totalEl.textContent = "$0";
    shippingEl.textContent = "Free";
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 100 ? 0 : 10;

  shippingEl.textContent = shipping === 0 ? "Free (Over $100)" : `$${shipping}`;
  totalEl.textContent = `$${subtotal + shipping}`;

  container.innerHTML = cart
    .map(
      (item) => `
      <div class="flex items-center gap-3.5 bg-[#f7f7f8] p-3 rounded-2xl">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover bg-white shrink-0" />
        <div class="flex-1 min-w-0">
          <h4 class="font-bold text-[13.5px] text-[#0d0d0d] truncate">${item.name}</h4>
          <p class="text-[12.5px] font-semibold text-gray-500 mt-0.5">$${item.price} each</p>
          <div class="flex items-center gap-2.5 mt-2">
            <button onclick="updateItemQty(${item.id}, -1)" class="w-6 h-6 rounded-full bg-white border border-gray-200 text-xs font-bold flex items-center justify-center hover:bg-gray-100">−</button>
            <span class="text-xs font-bold w-4 text-center">${item.qty}</span>
            <button onclick="updateItemQty(${item.id}, 1)" class="w-6 h-6 rounded-full bg-white border border-gray-200 text-xs font-bold flex items-center justify-center hover:bg-gray-100">+</button>
          </div>
        </div>
        <div class="font-extrabold text-sm text-[#0d0d0d]">$${item.price * item.qty}</div>
      </div>
    `
    )
    .join("");
}

function openCartDrawer() {
  renderCartItems();
  document.getElementById("cart-drawer").classList.remove("hidden");
}

function closeCartDrawer() {
  document.getElementById("cart-drawer").classList.add("hidden");
}

function checkoutViaWhatsApp() {
  if (cart.length === 0) {
    showToast("Please add at least one product first");
    return;
  }

  const name = document.getElementById("checkout-name").value.trim() || "Customer";
  const address = document.getElementById("checkout-address").value.trim() || "Not specified";
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 100 ? 0 : 10;

  const lines = cart.map((item) => `• ${item.name} (x${item.qty}) — $${item.price * item.qty}`).join("\n");
  const message = `Hello Techora! I'd like to place an order:\n\n${lines}\n\nShipping: ${shipping === 0 ? "Free" : "$" + shipping}\nTotal: $${subtotal + shipping}\n\nName: ${name}\nAddress: ${address}`;

  const whatsappUrl = `https://wa.me/15550192834?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  document.getElementById("modal-badge").textContent = product.badge;
  document.getElementById("modal-img").src = product.image;
  document.getElementById("modal-img").alt = product.name;
  document.getElementById("modal-cat").textContent = product.category;
  document.getElementById("modal-title").textContent = product.name;
  document.getElementById("modal-rating").textContent = `★ ${product.rating} (${product.reviews})`;
  document.getElementById("modal-price").textContent = `$${product.price}`;
  document.getElementById("modal-desc").textContent = product.description;

  const addBtn = document.getElementById("modal-add-btn");
  addBtn.onclick = () => {
    addToCart(product.id);
    closeProductModal();
  };

  document.getElementById("product-modal").classList.remove("hidden");
}

function closeProductModal() {
  document.getElementById("product-modal").classList.add("hidden");
}

function openSupportModal(topic) {
  const info = {
    Shipping: "All Techora orders are dispatched within 24 hours with live tracking. Orders over $100 qualify for complimentary express shipping.",
    Returns: "Changed your mind? Send any product back in its original condition within 14 days for a full refund or instant exchange.",
    FAQ: "No account is needed to shop! Simply add your favorite gadgets to your cart and tap Checkout to send your order directly via WhatsApp."
  };
  document.getElementById("support-title").textContent = topic;
  document.getElementById("support-body").textContent = info[topic] || "";
  document.getElementById("support-modal").classList.remove("hidden");
}

function closeSupportModal() {
  document.getElementById("support-modal").classList.add("hidden");
}

function handleNewsletterSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("newsletter-email");
  if (input.value.trim()) {
    showToast("Thanks for subscribing to Techora updates!");
    input.value = "";
  }
}

let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2400);
}

renderProducts();
updateCartBadge();