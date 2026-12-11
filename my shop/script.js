 const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="#f4f4f5"/>
      <circle cx="300" cy="275" r="70" fill="#e4e4e7"/>
      <path d="M210 410c25-55 155-55 180 0" fill="none" stroke="#a1a1aa" stroke-width="14" stroke-linecap="round"/>
      <text x="300" y="475" text-anchor="middle" fill="#71717a" font-family="system-ui,sans-serif" font-size="20" font-weight="600">Product Image</text>
    </svg>`
  );

const imgs = {
  Watches: [
    "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80"
  ],
  Audio: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
  ],
  Phones: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=600&q=80"
  ],
  Cameras: [
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=600&q=80"
  ],
  Accessories: [
    "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80"
  ]
};

const featured = [
  { title: "Pulse Ultra Smartwatch", category: "Watches", price: 199, rating: 4.9, reviews: "1.4k", isNew: true, image: imgs.Watches[0] },
  { title: "Pulse Active Band", category: "Watches", price: 149, rating: 4.7, reviews: "980", isNew: false, image: imgs.Watches[1] },
  { title: "Pulse Sport Edition", category: "Watches", price: 129, rating: 4.6, reviews: "640", isNew: false, image: imgs.Watches[2] },
  { title: "Aura Minimal Watch", category: "Watches", price: 119, rating: 4.5, reviews: "420", isNew: true, image: imgs.Watches[3] },
  { title: "Pulse Rugged", category: "Watches", price: 169, rating: 4.8, reviews: "760", isNew: false, image: imgs.Watches[4] },
  { title: "Studio Pro Headphones", category: "Audio", price: 89, rating: 4.7, reviews: "1.1k", isNew: false, image: imgs.Audio[0] }
];

const mix = [
  ["Watches", "Chrono Watch"], ["Watches", "Apex Band"], ["Watches", "Horizon Watch"], ["Watches", "Tempo Watch"],
  ["Watches", "Orbit Watch"], ["Watches", "Veloce Watch"], ["Watches", "Luxe Watch"], ["Watches", "Zenith Watch"],
  ["Watches", "Pulse Lite"], ["Watches", "Aero Watch"],
  ["Audio", "Air Buds"], ["Audio", "BassFlow"], ["Audio", "WaveMini"], ["Audio", "Soundbar Pro"], ["Audio", "Pod Mic"],
  ["Audio", "Beats Lite"], ["Audio", "BoomBox"], ["Audio", "ANC Studio"], ["Audio", "VibePod"], ["Audio", "SubWoofer"],
  ["Audio", "Crisp Mic"], ["Audio", "Neckband"], ["Audio", "ZenEar"], ["Audio", "Stage Mic"], ["Audio", "PocketBeat"],
  ["Audio", "CinemaBar"], ["Audio", "VelvetEar"], ["Audio", "DJ Headset"], ["Audio", "EchoSphere"], ["Audio", "ClearBuds"],
  ["Audio", "PulseMic"],
  ["Phones", "Nova X1"], ["Phones", "Nova Lite"], ["Phones", "PixelEdge 5G"], ["Phones", "Apex Fold"], ["Phones", "Zenith 5G"],
  ["Phones", "AeroPhone"], ["Phones", "Titan Rugged"], ["Phones", "Lumina Pro"], ["Phones", "Spark 5G"], ["Phones", "Horizon Note"],
  ["Cameras", "Lumina Cam"], ["Cameras", "SnapPocket"], ["Cameras", "CinePro 4K"], ["Cameras", "RetroFilm"],
  ["Cameras", "VistaZoom"], ["Cameras", "VlogMaster"], ["Cameras", "SteadyCam"], ["Cameras", "NightOwl"],
  ["Accessories", "MagDock"], ["Accessories", "USB-C Hub"], ["Accessories", "Fast Cable"], ["Accessories", "Leather Case"],
  ["Accessories", "ErgoMouse"], ["Accessories", "MechKey 75"], ["Accessories", "PowerBank"], ["Accessories", "Laptop Stand"],
  ["Accessories", "GaN 100W"], ["Accessories", "Car Mount"], ["Accessories", "Travel Dock"], ["Accessories", "Ear Tips"]
];

const products = [...featured, ...mix.map(([category, title], i) => ({
  title,
  category,
  price: 25 + ((i * 37) % 850),
  rating: Number((4.3 + (i % 7) * 0.1).toFixed(1)),
  reviews: `${150 + i * 45}`,
  isNew: i % 6 === 0,
  image: imgs[category][i % imgs[category].length]
}))].map((p, id) => ({ ...p, id: id + 1 }));

const cats = ["All products", "Watches", "Audio", "Phones", "Cameras", "Accessories"];
const state = {
  cat: "All products",
  max: 900,
  q: "",
  sort: "featured",
  onlyFavs: false,
  favs: new Set(),
  cart: []
};

function showToast(msg) {
  const box = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(8px)";
    el.style.transition = "all 0.2s ease";
    setTimeout(() => el.remove(), 220);
  }, 2200);
}

function updateSliderFill() {
  const input = document.getElementById("maxPrice");
  const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
  input.style.setProperty("--fill", `${pct}%`);
  document.getElementById("maxPriceLabel").textContent = `$${input.value}`;
  document.getElementById("budgetMeterFill").style.width = `${pct}%`;
}

function renderCats() {
  document.getElementById("categories").innerHTML = cats.map((c) => {
    const count = c === "All products" ? products.length : products.filter((p) => p.category === c).length;
    return `<li><button class="cat-btn ${state.cat === c ? "active" : ""}" data-c="${c}" type="button">
      <span>${c}</span><span class="pill">${count}</span></button></li>`;
  }).join("");

  document.querySelectorAll(".cat-btn").forEach((b) => {
    b.onclick = () => {
      state.cat = b.dataset.c;
      renderCats();
      renderGrid();
    };
  });
}

function renderGrid() {
  const list = products
    .filter((p) =>
      (state.cat === "All products" || p.category === state.cat) &&
      p.price <= state.max &&
      (!state.onlyFavs || state.favs.has(p.id)) &&
      p.title.toLowerCase().includes(state.q.trim().toLowerCase())
    )
    .sort((a, b) =>
      state.sort === "low" ? a.price - b.price :
      state.sort === "high" ? b.price - a.price :
      state.sort === "rating" ? b.rating - a.rating :
      a.id - b.id
    );

  const filterLabel = state.onlyFavs ? " (Saved only)" : "";
  document.getElementById("showing").innerHTML = `Showing ${list.length} products <span>of ${products.length}${filterLabel}</span>`;

  document.getElementById("grid").innerHTML = list.length ? list.map((p) => {
    const isFav = state.favs.has(p.id);
    return `
      <article class="card">
        <div class="img-wrap">
          ${p.isNew ? `<span class="badge-new">New</span>` : ""}
          <span class="badge-cat">${p.category}</span>
          <button class="fav-btn ${isFav ? "active" : ""}" type="button" title="Save item" onclick="toggleFav(${p.id})">
            ${isFav ? "♥" : "♡"}
          </button>
          <img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
        </div>
        <div class="title" title="${p.title}">${p.title}</div>
        <div class="meta">
          <span class="rating"><b>★</b> ${p.rating} (${p.reviews} reviews)</span>
          <span class="price">$${p.price}</span>
        </div>
        <div class="btns">
          <button class="btn btn-cart" type="button" onclick="addCart(${p.id})">Add to Cart</button>
          <button class="btn btn-view" type="button" onclick="openModal(${p.id})">View</button>
        </div>
      </article>`;
  }).join("") : `
    <div class="empty-box">
      <p style="font-weight:700; color:var(--text); margin-bottom:6px;">No products match your filters</p>
      <p style="margin-bottom:14px;">Try raising the max price slider or clearing your search text.</p>
      <button class="btn btn-view" type="button" onclick="resetAll()">Reset Filters</button>
    </div>`;
}

function toggleFav(id) {
  const item = products.find((p) => p.id === id);
  if (state.favs.has(id)) {
    state.favs.delete(id);
    showToast(`Removed "${item.title}" from saved`);
  } else {
    state.favs.add(id);
    showToast(`Saved "${item.title}" ♥`);
  }
  document.getElementById("favCount").textContent = state.favs.size;
  renderGrid();
}

function addCart(id) {
  const item = products.find((p) => p.id === id);
  if (!item) return;
  const existing = state.cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, qty: 1 });
  }
  renderCart();
  showToast(`Added "${item.title}" to cart`);
}

function changeQty(id, delta) {
  const idx = state.cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  renderCart();
}

function renderCart() {
  const totalItems = state.cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById("cartCount").textContent = totalItems;
  document.getElementById("drawerTotal").textContent = `$${totalPrice}`;

  const wrap = document.getElementById("drawerItems");
  if (!state.cart.length) {
    wrap.innerHTML = `<p class="showing" style="text-align:center; padding:32px 0;">Your cart is currently empty.</p>`;
    return;
  }

  wrap.innerHTML = state.cart.map((item) => `
    <div class="drawer-item">
      <img src="${item.image}" alt="${item.title}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
      <div>
        <div style="font-size:13px; font-weight:700;">${item.title}</div>
        <div style="font-size:12px; color:var(--muted);">$${item.price} each</div>
      </div>
      <div style="display:flex; align-items:center; gap:6px;">
        <button class="btn btn-cart" style="padding:3px 8px;" type="button" onclick="changeQty(${item.id}, -1)">-</button>
        <span style="font-size:12.5px; font-weight:700;">${item.qty}</span>
        <button class="btn btn-cart" style="padding:3px 8px;" type="button" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>`).join("");
}

function openModal(id) {
  const p = products.find((item) => item.id === id);
  if (!p) return;
  const modalImg = document.getElementById("modalImg");
  modalImg.onerror = () => {
    modalImg.onerror = null;
    modalImg.src = FALLBACK_IMG;
  };
  modalImg.src = p.image;
  document.getElementById("modalCat").textContent = p.category;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalRating").innerHTML = `<b>★</b> ${p.rating} (${p.reviews} verified reviews)`;
  document.getElementById("modalDesc").textContent =
    `Designed for everyday reliability and clean aesthetics. Includes fast dispatch, easy returns, and full ${p.category.toLowerCase()} compatibility.`;
  document.getElementById("modalPrice").textContent = `$${p.price}`;
  document.getElementById("modalAddBtn").onclick = () => {
    addCart(p.id);
    closeModal();
  };
  document.getElementById("modalBackdrop").classList.add("open");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
}

function resetAll() {
  state.cat = "All products";
  state.max = 900;
  state.q = "";
  state.sort = "featured";
  state.onlyFavs = false;
  document.getElementById("search").value = "";
  document.getElementById("clearSearch").classList.remove("visible");
  document.getElementById("maxPrice").value = 900;
  document.getElementById("sort").value = "featured";
  document.getElementById("favFilterBtn").style.borderColor = "";
  updateSliderFill();
  renderCats();
  renderGrid();
}

document.getElementById("search").oninput = (e) => {
  state.q = e.target.value;
  document.getElementById("clearSearch").classList.toggle("visible", Boolean(state.q));
  renderGrid();
};

document.getElementById("clearSearch").onclick = () => {
  state.q = "";
  document.getElementById("search").value = "";
  document.getElementById("clearSearch").classList.remove("visible");
  renderGrid();
};

document.getElementById("maxPrice").oninput = (e) => {
  state.max = +e.target.value;
  updateSliderFill();
  renderGrid();
};

document.getElementById("sort").onchange = (e) => {
  state.sort = e.target.value;
  renderGrid();
};

document.getElementById("resetFilters").onclick = resetAll;

document.getElementById("favFilterBtn").onclick = function () {
  state.onlyFavs = !state.onlyFavs;
  this.style.borderColor = state.onlyFavs ? "var(--red)" : "";
  renderGrid();
};

document.getElementById("openCartBtn").onclick = () => {
  document.getElementById("drawerBackdrop").classList.add("open");
};

document.getElementById("closeDrawer").onclick = () => {
  document.getElementById("drawerBackdrop").classList.remove("open");
};

document.getElementById("drawerBackdrop").onclick = (e) => {
  if (e.target.id === "drawerBackdrop") e.target.classList.remove("open");
};

document.getElementById("closeModal").onclick = closeModal;
document.getElementById("modalBackdrop").onclick = (e) => {
  if (e.target.id === "modalBackdrop") closeModal();
};

document.getElementById("checkoutBtn").onclick = () => {
  if (!state.cart.length) {
    showToast("Your cart is empty!");
    return;
  }
  showToast("Order placed! Thank you for shopping.");
  state.cart = [];
  renderCart();
  document.getElementById("drawerBackdrop").classList.remove("open");
};

updateSliderFill();
renderCats();
renderCart();
renderGrid();