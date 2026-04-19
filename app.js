/**
 * TelphaVastra — app.js
 * Full e-commerce logic: products, filters, cart, wishlist,
 * quick view, search suggestions, spin wheel, mega menu
 */

/* =============================================
   1. PRODUCT DATA — 30 clothing products
   (real-person fashion images via Unsplash)
============================================= */
const PRODUCTS = [
  // --- ETHNIC WEAR ---
  {
    id:1, brand:"TelphaVastra", title:"Printed Anarkali Kurta Set with Dupatta — Floral Maroon",
    category:"Ethnic", price:1299, orig:2599, discount:50, rating:4.6, reviews:8420,
    assured:true, isNew:false, fewLeft:false, trending:true, premium:false,
    colors:["#A63D32","#1a1a1a","#E8DCCB"], sizes:["S","M","L","XL","Free Size"],
    img1:"Images/Printed Anarkali.jpg",
    desc:"Beautiful printed Anarkali kurta with matching dupatta. Perfect for festive occasions"
  },
  {
    id:2, brand:"Libas", title:"Embroidered Chiffon Saree with Unstitched Blouse — Royal Blue",
    category:"Sarees", price:1899, orig:3799, discount:50, rating:4.5, reviews:5630,
    assured:true, isNew:false, fewLeft:true, trending:false, premium:true,
    colors:["#1976d2","#A63D32","#1a1a1a"], sizes:["Free Size"],
    img1:"Images/Embroidered Chiffon Saree1.jpg",
    desc:"Exquisite embroidered chiffon saree with delicate border work."
  },
  {
    id:3, brand:"Biba", title:"A-Line Cotton Kurti with Mirror Work — Multicolor",
    category:"Kurtis", price:799, orig:1599, discount:50, rating:4.4, reviews:12800,
    assured:true, isNew:true, fewLeft:false, trending:true, premium:false,
    colors:["#e91e63","#f9a825","#388e3c"], sizes:["S","M","L","XL","XXL","Free Size"],
    img1:"Images/A-Line Cotton Kurti.jpg",
    desc:"A-line cotton kurti adorned with traditional mirror work embroidery."
  },
  {
    id:5, brand:"TelphaVastra", title:"Lehenga Choli with Sequin Embroidery — Rose Gold",
    category:"Lehenga", price:3499, orig:6999, discount:50, rating:4.8, reviews:3100,
    assured:true, isNew:false, fewLeft:true, trending:true, premium:true,
    colors:["#c9a688","#A63D32","#283593"], sizes:["S","M","L","XL","Free Size"],
    img1:"Images/Lehenga Choli.jpg",
    desc:"Stunning lehenga choli with hand-sewn sequin embroidery for bridal occasions."
  },

  // --- WESTERN WEAR ---
  {
    id:11, brand:"Zara", title:"Flared Midi Dress with Floral Print — Blush Pink",
    category:"Dresses", price:2299, orig:3999, discount:43, rating:4.6, reviews:6700,
    assured:false, isNew:true, fewLeft:false, trending:true, premium:true,
    colors:["#f8bbd0","#fff","#1a1a1a"], sizes:["XS","S","M","L","XL"],
    img1:"Images/Blush Pink.jpg",
    desc:"Feminine floral flared midi dress with smocked waist and flutter sleeves."
  },
  {
    id:12, brand:"H&M", title:"Straight Leg Jeans — Dark Indigo Wash",
    category:"Jeans", price:1499, orig:2999, discount:50, rating:4.3, reviews:14500,
    assured:false, isNew:false, fewLeft:false, trending:false, premium:false,
    colors:["#283593","#1a1a1a","#9e9e9e"], sizes:["28","30","32","34","36"],
    img1:"Images/Straight Leg Jeans.jpg",
    desc:"Classic straight-leg jeans in dark indigo wash with subtle fading."
  },
  {
    id:13, brand:"TelphaVastra", title:"Embroidered Georgette Maxi Dress — Emerald Green",
    category:"Dresses", price:2199, orig:4399, discount:50, rating:4.7, reviews:3200,
    assured:true, isNew:true, fewLeft:false, trending:true, premium:true,
    colors:["#00695c","#1a1a1a"], sizes:["S","M","L","XL"],
    img1:"Images/Emerald Green.jpg",
    desc:"Elegant emerald green maxi dress with delicate thread embroidery."
  },

  // --- MEN ---
  {
    id:101, brand:"Roadster", title:"Men Slim Fit Checked Casual Shirt",
    category:"Men", price:899, orig:1799, discount:50, rating:4.2, reviews:1200,
    assured:true, isNew:true, fewLeft:false, trending:true, premium:false,
    colors:["#1a1a1a","#fff","#1976d2"], sizes:["S","M","L","XL"],
    img1:"Images/Men Slim Fit.jpg",
    desc:"Pure cotton slim fit checked shirt for men."
  },
  {
    id:102, brand:"Mast & Harbour", title:"Men Blue Regular Fit Solid Casual Shirt",
    category:"Men", price:1099, orig:2199, discount:50, rating:4.1, reviews:850,
    assured:true, isNew:false, fewLeft:true, trending:false, premium:false,
    colors:["#1976d2","#fff"], sizes:["S","M","L","XL"],
    img1:"Images/Men Blue Regular.jpg",
    desc:"Classic blue casual shirt for everyday wear."
  },
  {
    id:103, brand:"TelphaVastra", title:"Men's Premium Cotton White Shirt",
    category:"Men", price:1299, orig:2599, discount:50, rating:4.5, reviews:1400,
    assured:true, isNew:true, fewLeft:false, trending:true, premium:true,
    colors:["#ffffff"], sizes:["S","M","L","XL","XXL"],
    img1:"Images/Men's Premium Cotton White Shirt.jpg",
    desc:"Crisp white premium cotton shirt for formal and semi-formal occasions."
  },
  {
    id:104, brand:"Nike", title:"Men's Training T-Shirt — Active Blue",
    category:"Men", price:1499, orig:2999, discount:50, rating:4.6, reviews:2100,
    assured:true, isNew:false, fewLeft:false, trending:true, premium:false,
    colors:["#1976d2","#1a1a1a"], sizes:["S","M","L","XL"],
    img1:"Images/Men's Training T-Shirt.jpg",
    desc:"Lightweight and breathable training t-shirt for workouts."
  },

  // --- KIDS ---
  {
    id:201, brand:"Gini & Jony", title:"Girls Pink Printed A-Line Dress",
    category:"Kids & Toys", price:799, orig:1599, discount:50, rating:4.4, reviews:450,
    assured:true, isNew:true, fewLeft:false, trending:true, premium:false,
    colors:["#f8bbd0","#fff"], sizes:["2-3Y","3-4Y","4-5Y"],
    img1:"Images/Girls Pink.jpg",
    desc:"Comfortable and stylish pink printed dress for girls."
  },
  {
    id:202, brand:"U.S. Polo Assn. Kids", title:"Boys Blue Solid Polo T-shirt",
    category:"Kids & Toys", price:699, orig:1399, discount:50, rating:4.3, reviews:320,
    assured:false, isNew:false, fewLeft:false, trending:false, premium:false,
    colors:["#1976d2","#fff"], sizes:["5-6Y","7-8Y","9-10Y"],
    img1:"Images/Boys Blue.jpg",
    desc:"Classic blue polo t-shirt for boys, perfect for outings."
  },
  {
    id:203, brand:"Mothercare", title:"Baby Boys Striped Romper",
    category:"Kids & Toys", price:599, orig:1199, discount:50, rating:4.5, reviews:180,
    assured:true, isNew:true, fewLeft:true, trending:false, premium:false,
    colors:["#0ea5e9","#ffffff"], sizes:["0-6M","6-12M","12-18M"],
    img1:"Images/Baby Boys.jpg",
    desc:"Cute striped romper for baby boys made from soft cotton."
  },

  // --- LINGERIE ---
  {
    id:801, brand:"Enamor", title:"Women's Padded Wired Bra — Blush Pink",
    category:"Lingerie", price:899, orig:1799, discount:50, rating:4.4, reviews:3200,
    assured:true, isNew:false, fewLeft:false, trending:false, premium:false,
    colors:["#f8bbd0","#1a1a1a"], sizes:["32B","34B","36B"],
    img1:"Images/Bra.jpg",
    desc:"Comfortable padded and wired bra for perfect support and shape."
  },
  {
    id:802, brand:"Zivame", title:"Women's Satin Nightdress — Navy Blue",
    category:"Lingerie", price:1299, orig:2599, discount:50, rating:4.6, reviews:1500,
    assured:true, isNew:true, fewLeft:false, trending:true, premium:true,
    colors:["#1a237e","#000000"], sizes:["S","M","L","XL"],
    img1:"Images/Nightdress.jpg",
    desc:"Luxurious satin nightdress with delicate lace trim."
  },

  // --- MORE CLOTHING (To fill up grid) ---
  {
    id:401, brand:"TelphaVastra", title:"Men's Casual Bomber Jacket — Olive",
    category:"Men", price:2499, orig:4999, discount:50, rating:4.7, reviews:1100,
    assured:true, isNew:true, fewLeft:true, trending:true, premium:true,
    colors:["#556b2f","#1a1a1a"], sizes:["S","M","L","XL"],
    img1:"Images/Boy Jacket.jpg",
    desc:"Stylish bomber jacket for men, perfect for layering."
  },
  {
    id:402, brand:"H&M", title:"Men's Relaxed Fit Chinos — Tan",
    category:"Men", price:1499, orig:2999, discount:50, rating:4.3, reviews:3400,
    assured:false, isNew:false, fewLeft:false, trending:false, premium:false,
    colors:["#d2b48c","#1a1a1a"], sizes:["30","32","34","36"],
    img1:"Images/Relaxed fit.jpg",
    desc:"Comfortable relaxed fit chinos in a versatile tan shade."
  },
   {
    id:602, brand:"Zara", title:"Women's Wedding Gown — Ivory White Designer Bridal Dress",
    category:"Dresses", price:4999, orig:7999, discount:50, rating:4.8, reviews:1200,
    assured:true, isNew:true, fewLeft:true, trending:true, premium:true,
    colors:["#f5f5dc","#000000"], sizes:["XS","S","M","L"],
    img1:"Images/Women's Wedding Gown.jpg",
    desc:"Sophisticated satin slip dress for evening wear."
  },
  {
    id:501, brand:"Libas", title:"Silk Blend Kurta with Embroidered Yoke",
    category:"Ethnic", price:1599, orig:3199, discount:50, rating:4.4, reviews:5100,
    assured:true, isNew:false, fewLeft:false, trending:true, premium:false,
    colors:["#c2185b","#1a1a1a"], sizes:["S","M","L","XL"],
    img1:"Images/Silk Blend Kurta.jpg",
    desc:"Elegant silk blend kurta with intricate embroidery on the yoke."
  },
  {
    id:502, brand:"Biba", title:"Cotton Printed Salwar Suit Set",
    category:"Ethnic", price:2499, orig:4999, discount:50, rating:4.5, reviews:2800,
    assured:true, isNew:false, fewLeft:false, trending:false, premium:false,
    colors:["#00acc1","#ffffff"], sizes:["S","M","L","XL"],
    img1:"Images/Printed Cotton Kurti.jpg",
    desc:"Traditional cotton printed salwar suit set with matching dupatta."
  },
  {
    id:601, brand:"TelphaVastra", title:"Women's Denim Trucker Jacket",
    category:"Dresses", price:1899, orig:3799, discount:50, rating:4.7, reviews:900,
    assured:true, isNew:true, fewLeft:false, trending:true, premium:false,
    colors:["#283593","#ffffff"], sizes:["XS","S","M","L"],
    img1:"Images/Women's Jacket.jpg",
    desc:"Classic denim trucker jacket for women, a timeless wardrobe essential."
  },
  {
    id:601, brand:"TelphaVastra", title:"Women's Bridal Lehenga",
    category:"Dresses", price:1899, orig:3799, discount:50, rating:4.7, reviews:900,
    assured:true, isNew:true, fewLeft:false, trending:true, premium:false,
    colors:["#283593","#ffffff"], sizes:["XS","S","M","L"],
    img1:"Images/Lehenga.jpg",
    desc:"Classic denim trucker jacket for women, a timeless wardrobe essential."
  },
  {
    id:602, brand:"Zara", title:"Satin Slip Dress — Champagne",
    category:"Dresses", price:3999, orig:6999, discount:50, rating:4.8, reviews:1200,
    assured:true, isNew:true, fewLeft:true, trending:true, premium:true,
    colors:["#f5f5dc","#000000"], sizes:["XS","S","M","L"],
    img1:"Images/Satin Slip Dress.jpg",
    desc:"Sophisticated satin slip dress for evening wear."
  },
  {
    id:602, brand:"Zara", title:"Women's Bridal Lehenga",
    category:"Dresses", price:8999, orig:10999, discount:50, rating:4.8, reviews:1200,
    assured:true, isNew:true, fewLeft:true, trending:true, premium:true,
    colors:["#f5f5dc","#000000"], sizes:["XS","S","M","L"],
    img1:"Images/Lehenga.jpg",
    desc:"Sophisticated satin slip dress for evening wear."
  }

];
/* =============================================
   2. APP STATE
============================================= */
const state = {
  allProducts: PRODUCTS,
  filtered: [],
  page: 1,
  perPage: 8,
  sort: "relevance",
  cart: [],
  wishlist: new Set(),
  filters: {
    search: "", categories: [], brands: [], ratings: [],
    priceMin: 100, priceMax: 5000, discount: 0,
    newOnly: false, offersOnly: false, assuredOnly: false,
    sizes: [], colors: [],
  },
};

/* =============================================
   3. DOM REFERENCES
============================================= */
const productGrid    = document.getElementById("productGrid");
const resultCount    = document.getElementById("resultCount");
const noResults      = document.getElementById("noResults");
const pagination     = document.getElementById("pagination");
const pageNums       = document.getElementById("pageNums");
const pagePrev       = document.getElementById("pagePrev");
const pageNext       = document.getElementById("pageNext");
const cartBadge      = document.getElementById("cartBadge");
const wishBadge      = document.getElementById("wishBadge");
const cartToast      = document.getElementById("cartToast");
const cartToastMsg   = document.getElementById("cartToastMsg");
const globalSearch   = document.getElementById("globalSearch");
const searchClear    = document.getElementById("searchClear");
const clearAllBtn    = document.getElementById("clearAllBtn");
const resetFiltersBtn= document.getElementById("resetFiltersBtn");
const priceMinDisp   = document.getElementById("priceMinDisp");
const priceMaxDisp   = document.getElementById("priceMaxDisp");
const priceMinRange  = document.getElementById("priceMin");
const priceMaxRange  = document.getElementById("priceMax");
const priceFill      = document.getElementById("priceFill");
const hamburger      = document.getElementById("hamburger");
const mobMenu        = document.getElementById("mobMenu");
const mobOverlay     = document.getElementById("mobOverlay");
const mobClose       = document.getElementById("mobClose");
const brandSearch    = document.getElementById("brandSearch");
const searchSugg     = document.getElementById("searchSuggestions");
const activeFiltersBar = document.getElementById("activeFiltersBar");
const afTags         = document.getElementById("afTags");
const afClearAll     = document.getElementById("afClearAll");
const qvOverlay      = document.getElementById("qvOverlay");
const qvClose        = document.getElementById("qvClose");
const filterMobBtn   = document.getElementById("filterMobBtn");
const sidebar        = document.getElementById("sidebar");
const navSearchBtn   = document.getElementById("navSearchBtn");

/* =============================================
   4. TOP STRIP CLOSE
============================================= */
const tstripClose = document.getElementById("tstripClose");
if (tstripClose) {
  tstripClose.addEventListener("click", () => {
    const ts = document.getElementById("tstrip");
    if (ts) ts.style.display = "none";
  });
}

/* =============================================
   5. MOBILE MENU
============================================= */
hamburger.addEventListener("click", () => {
  mobMenu.classList.add("open"); mobOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
});
function closeMobMenu() {
  mobMenu.classList.remove("open"); mobOverlay.classList.remove("open");
  document.body.style.overflow = "";
}
mobOverlay.addEventListener("click", closeMobMenu);
mobClose.addEventListener("click", closeMobMenu);

/* Mobile filter drawer */
if (filterMobBtn) {
  filterMobBtn.addEventListener("click", () => {
    sidebar.classList.toggle("mob-open");
    document.body.style.overflow = sidebar.classList.contains("mob-open") ? "hidden" : "";
  });
}
document.addEventListener("click", (e) => {
  if (window.innerWidth <= 900 && sidebar.classList.contains("mob-open")) {
    if (!sidebar.contains(e.target) && e.target !== filterMobBtn && !filterMobBtn.contains(e.target)) {
      sidebar.classList.remove("mob-open");
      document.body.style.overflow = "";
    }
  }
});

/* =============================================
   6. FILTER ACCORDION
============================================= */
document.querySelectorAll(".filter-block-header, .filter-tree-parent").forEach(hdr => {
  const tid  = hdr.dataset.toggle;
  const body = document.getElementById(tid);
  const arr  = hdr.querySelector(".toggle-arrow, .tree-arr");
  
  // Initialize: open by default if it's one of these, otherwise collapsed
  const shouldBeOpen = ["f-cat", "f-gender"].includes(tid);
  if (body && !shouldBeOpen) {
    body.classList.add("collapsed");
    if (arr) arr.classList.add("rotated");
  }

  hdr.addEventListener("click", () => {
    if (!body) return;
    const isCollapsed = body.classList.toggle("collapsed");
    if (arr) arr.classList.toggle("rotated", isCollapsed);
  });
});

/* =============================================
   7. PRICE RANGE SLIDER
============================================= */
function updateSlider() {
  let mn = parseInt(priceMinRange.value), mx = parseInt(priceMaxRange.value);
  if (mn > mx - 100) { priceMinRange.value = mx - 100; mn = mx - 100; }
  priceMinDisp.textContent = mn.toLocaleString("en-IN");
  priceMaxDisp.textContent = mx.toLocaleString("en-IN");
  const pMn = ((mn - 100) / 4900) * 100, pMx = ((mx - 100) / 4900) * 100;
  priceFill.style.left = pMn + "%"; priceFill.style.width = (pMx - pMn) + "%";
  state.filters.priceMin = mn; state.filters.priceMax = mx;
  applyFilters();
}
priceMinRange.addEventListener("input", updateSlider);
priceMaxRange.addEventListener("input", updateSlider);
updateSlider();

document.querySelectorAll(".price-preset").forEach(r => {
  r.addEventListener("change", () => {
    const [lo, hi] = r.value.split("-").map(Number);
    priceMinRange.value = lo || 100; priceMaxRange.value = hi;
    state.filters.priceMin = lo || 100; state.filters.priceMax = hi;
    updateSlider();
  });
});

/* =============================================
   8. GATHER FILTERS
============================================= */
function gatherFilters() {
  state.filters.categories = [...document.querySelectorAll(".cat-filter:checked")].map(c => c.value);
  state.filters.brands     = [...document.querySelectorAll(".brand-filter:checked")].map(b => b.value);
  state.filters.ratings    = [...document.querySelectorAll(".rating-filter:checked")].map(r => parseInt(r.value));
  const dr = document.querySelector(".disc-filter:checked");
  state.filters.discount   = dr ? parseInt(dr.value) : 0;
  state.filters.sizes      = [...document.querySelectorAll(".s-pill.active")].map(s => s.dataset.size);
  state.filters.newOnly    = document.getElementById("newArrToggle")?.checked || false;
  state.filters.offersOnly = document.getElementById("offersToggle")?.checked || false;
  state.filters.assuredOnly= document.getElementById("assuredToggle")?.checked || false;
  updateActiveFiltersBar();
}

document.querySelectorAll(".cat-filter,.brand-filter,.rating-filter,.disc-filter").forEach(el =>
  el.addEventListener("change", () => { gatherFilters(); applyFilters(); })
);
["newArrToggle","offersToggle","assuredToggle"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("change", () => { gatherFilters(); applyFilters(); });
});

/* Size pills */
document.querySelectorAll(".s-pill").forEach(p =>
  p.addEventListener("click", () => { p.classList.toggle("active"); gatherFilters(); applyFilters(); })
);

/* Color swatches */
document.querySelectorAll(".col-swatch").forEach(s =>
  s.addEventListener("click", () => {
    s.classList.toggle("active");
    state.filters.colors = [...document.querySelectorAll(".col-swatch.active")].map(c => c.dataset.color);
    updateActiveFiltersBar(); applyFilters();
  })
);

/* Gender pills */
document.querySelectorAll(".g-pill").forEach(p =>
  p.addEventListener("click", () => {
    document.querySelectorAll(".g-pill").forEach(x => x.classList.remove("active"));
    p.classList.add("active");
    showToast("Gender: " + p.dataset.g, "bi-filter");
  })
);

/* Show more brands */
const showMoreBrandsBtn = document.getElementById("showMoreBrands");
if (showMoreBrandsBtn) showMoreBrandsBtn.addEventListener("click", () => {
  showMoreBrandsBtn.textContent = "Showing all brands";
  showMoreBrandsBtn.style.display = "none";
});

/* =============================================
   9. ACTIVE FILTERS BAR
============================================= */
function updateNavbarActiveHighlight() {
  const cats = state.filters.categories;
  document.querySelectorAll(".cat-item").forEach(item => {
    const link = item.querySelector(".cat-link");
    if (!link) return;
    const txt = link.textContent.trim().toLowerCase();
    
    // Check if this category link matches any of the active filter categories
    const isActive = cats.some(c => {
      const nc = c.toLowerCase();
      return txt.includes(nc) || nc.includes(txt);
    });

    item.classList.toggle("active-cat", isActive);
  });

  // Handle "Popular" (default if no categories selected)
  if (cats.length === 0) {
    const popular = Array.from(document.querySelectorAll(".cat-item")).find(i => i.textContent.trim() === "Popular");
    if (popular) popular.classList.add("active-cat");
  } else {
    const popular = Array.from(document.querySelectorAll(".cat-item")).find(i => i.textContent.trim() === "Popular");
    if (popular) popular.classList.remove("active-cat");
  }
}

function updateActiveFiltersBar() {
  updateNavbarActiveHighlight();
  const tags = [];
  state.filters.categories.forEach(v => tags.push({ label: v, key:"cat", value: v }));
  state.filters.brands.forEach(v => tags.push({ label: v, key:"brand", value: v }));
  state.filters.sizes.forEach(v => tags.push({ label: "Size: " + v, key:"size", value: v }));
  state.filters.colors.forEach(v => tags.push({ label: v, key:"color", value: v }));
  if (state.filters.discount > 0) tags.push({ label: state.filters.discount + "%+ off", key:"disc" });
  if (state.filters.newOnly)    tags.push({ label: "New Arrivals", key:"new" });
  if (state.filters.assuredOnly) tags.push({ label: "Assured", key:"assured" });
  if (!tags.length) { activeFiltersBar.style.display = "none"; return; }
  activeFiltersBar.style.display = "block";
  afTags.innerHTML = tags.map(t =>
    `<span class="af-tag">${t.label} <button onclick="removeFilter('${t.key}','${t.value||''}')">✕</button></span>`
  ).join("");
}

function removeFilter(key, value) {
  if (key === "cat") { const cb = document.querySelector(`.cat-filter[value="${value}"]`); if (cb) cb.checked = false; }
  else if (key === "brand") { const cb = document.querySelector(`.brand-filter[value="${value}"]`); if (cb) cb.checked = false; }
  else if (key === "size") { const btn = document.querySelector(`.s-pill[data-size="${value}"]`); if (btn) btn.classList.remove("active"); }
  else if (key === "color") { const sw = document.querySelector(`.col-swatch[data-color="${value}"]`); if (sw) sw.classList.remove("active"); }
  else if (key === "disc") { const r = document.querySelector(".disc-filter:checked"); if (r) r.checked = false; }
  else if (key === "new") { const t = document.getElementById("newArrToggle"); if (t) t.checked = false; }
  else if (key === "assured") { const t = document.getElementById("assuredToggle"); if (t) t.checked = false; }
  gatherFilters(); applyFilters();
}

if (afClearAll) afClearAll.addEventListener("click", clearAllFilters);

/* =============================================
   10. FILTER + SORT LOGIC
============================================= */
function applyFilters() {
  let products = [...state.allProducts];
  const q = state.filters.search.toLowerCase();
  if (q) products = products.filter(p => p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  
  // Category Filter
  if (state.filters.categories.length) {
    products = products.filter(p => {
      return state.filters.categories.some(cat => {
        const c = cat.toLowerCase();
        const pc = p.category.toLowerCase();
        // Match exact or check if product category is contained in filter (e.g. "Ethnic" matches "Women Ethnic")
        return pc.includes(c) || c.includes(pc);
      });
    });
  }

  if (state.filters.brands.length) products = products.filter(p => {
    const nm = p.brand.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    return state.filters.brands.some(b => { const nb = b.replace(/[^a-zA-Z0-9]/g, "").toLowerCase(); return nm.includes(nb) || nb.includes(nm); });
  });
  if (state.filters.ratings.length) {
    const minR = Math.min(...state.filters.ratings);
    products = products.filter(p => p.rating >= minR);
  }
  products = products.filter(p => p.price >= state.filters.priceMin && p.price <= state.filters.priceMax);
  if (state.filters.discount > 0) products = products.filter(p => p.discount >= state.filters.discount);
  if (state.filters.newOnly) products = products.filter(p => p.isNew);
  if (state.filters.assuredOnly) products = products.filter(p => p.assured);
  if (state.filters.sizes.length) products = products.filter(p => p.sizes && state.filters.sizes.some(s => p.sizes.includes(s)));
  
  // Sort
  switch (state.sort) {
    case "price-asc":  products.sort((a,b) => a.price - b.price); break;
    case "price-desc": products.sort((a,b) => b.price - a.price); break;
    case "rating":     products.sort((a,b) => b.reviews - a.reviews); break;
    case "newest":     products.sort((a,b) => b.isNew - a.isNew); break;
    default:           products.sort((a,b) => b.reviews - a.reviews);
  }
  state.filtered = products; state.page = 1;
  renderProducts(); renderPagination();
}

/* =============================================
   11. BUILD CARD HTML
============================================= */
function buildCard(p, delay) {
  const wished = state.wishlist.has(p.id);
  const inrPrice = "₹" + p.price.toLocaleString("en-IN");
  const inrOrig  = "₹" + p.orig.toLocaleString("en-IN");
  
  // Determine delivery day (Friday as per screenshot, or dynamic)
  const deliveryDay = "Friday"; 

  return `
  <div class="product-card" data-id="${p.id}" style="animation-delay:${delay}ms">
    <div class="card-img-wrap">
      <img class="card-img-primary" src="${p.img1}" alt="${p.title}" loading="lazy"/>
      <div class="card-badge-hot">HOT DEAL</div>
      <button class="card-wish-btn ${wished ? "wished" : ""}"
              onclick="toggleWishlist(${p.id}, event)" title="Wishlist">
        <i class="bi bi-heart${wished ? "-fill" : ""}"></i>
      </button>
    </div>
    <div class="card-body">
      <div class="card-brand">${p.brand}</div>
      <div class="card-title">${p.title}</div>
      
      <div class="card-rating-row">
        <div class="stars">
          <i class="bi bi-star-fill"></i>
          <i class="bi bi-star-fill"></i>
          <i class="bi bi-star-fill"></i>
          <i class="bi bi-star-fill"></i>
          <i class="bi bi-star"></i>
        </div>
        <span class="rating-count">(${p.reviews.toLocaleString("en-IN")})</span>
      </div>

      <div class="card-price-row">
        <span class="price-now">${inrPrice}</span>
        <span class="price-orig">M.R.P: ${inrOrig}</span>
      </div>
      <div class="price-off">(${p.discount}% off)</div>
      
      <div class="card-delivery">
        FREE Delivery by <span class="delivery-day">${deliveryDay}</span>
      </div>

      <div class="card-actions-row">
        <button class="btn-view" onclick="openQuickView(${p.id})">View</button>
        <button class="btn-add-cart" onclick="addToCart(${p.id}, event)">
          <span class="btn-text">Add to Cart</span>
           <i class="fa-solid fa-bag-shopping bag-icon"></i>
        </button>
      </div>
    </div>
  </div>`;
}


/* =============================================
   12. RENDER PRODUCTS
============================================= */
function renderProducts() {
  const { filtered, page, perPage } = state;
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  resultCount.textContent = filtered.length;
  if (!filtered.length) {
    productGrid.style.display = "none";
    noResults.style.display = "block"; pagination.style.display = "none"; return;
  }
  noResults.style.display = "none";
  productGrid.style.display = "grid"; pagination.style.display = "flex";
  productGrid.innerHTML = paginated.map((p, i) => buildCard(p, i * 45)).join("");
}

/* =============================================
   13. PAGINATION
============================================= */
function renderPagination() {
  const total = Math.ceil(state.filtered.length / state.perPage);
  pagePrev.disabled = state.page <= 1; pageNext.disabled = state.page >= total;
  let html = "";
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= state.page - 2 && i <= state.page + 2)) {
      html += `<button class="pg-num ${i === state.page ? "active" : ""}" onclick="goToPage(${i})">${i}</button>`;
    } else if (i === state.page - 3 || i === state.page + 3) {
      html += `<span style="padding:0 .2rem;color:var(--text-soft)">…</span>`;
    }
  }
  pageNums.innerHTML = html;
}
function goToPage(n) {
  state.page = Math.max(1, Math.min(n, Math.ceil(state.filtered.length / state.perPage)));
  renderProducts(); renderPagination();
  document.querySelector(".listing-area")?.scrollIntoView({ behavior:"smooth", block:"start" });
}
pagePrev.addEventListener("click", () => goToPage(state.page - 1));
pageNext.addEventListener("click", () => goToPage(state.page + 1));

/* =============================================
   14. SORT
============================================= */
document.querySelectorAll(".sort-btn").forEach(btn =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".sort-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active"); state.sort = btn.dataset.sort; applyFilters();
  })
);

/* =============================================
   15. CART
============================================= */
function addToCart(id, event) {
  if (event) { event.stopPropagation(); addRipple(event.currentTarget, event); }
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const ex = state.cart.find(x => x.id === id);
  if (ex) ex.qty++; else state.cart.push({ ...p, qty: 1 });
  cartBadge.textContent = state.cart.reduce((s, x) => s + x.qty, 0);
  showToast(p.brand + " — " + p.category + " added to cart!");
}

/* =============================================
   16. WISHLIST
============================================= */
function toggleWishlist(id) {
  if (state.wishlist.has(id)) { state.wishlist.delete(id); showToast("Removed from wishlist", "bi-heart"); }
  else { state.wishlist.add(id); const p = PRODUCTS.find(x => x.id === id); showToast((p?.brand || "") + " added to wishlist ♥", "bi-heart-fill"); }
  wishBadge.textContent = state.wishlist.size;
  const card = document.querySelector(`.product-card[data-id="${id}"]`);
  if (card) {
    const btn = card.querySelector(".card-wish-btn");
    const inW = state.wishlist.has(id);
    btn.className = "card-wish-btn" + (inW ? " wished" : "");
    btn.innerHTML = `<i class="bi bi-heart${inW ? "-fill" : ""}"></i>`;
  }
}

/* =============================================
   17. RIPPLE EFFECT
============================================= */
function addRipple(btn, e) {
  const rect = btn.getBoundingClientRect();
  const r = document.createElement("span");
  r.className = "ripple";
  r.style.left = (e.clientX - rect.left) + "px";
  r.style.top  = (e.clientY - rect.top)  + "px";
  btn.appendChild(r);
  setTimeout(() => r.remove(), 700);
}

/* =============================================
   18. TOAST
============================================= */
let toastTimer = null;
function showToast(msg, icon = "bi-check-circle-fill") {
  clearTimeout(toastTimer);
  cartToast.querySelector("i").className = "bi " + icon;
  cartToastMsg.textContent = msg;
  cartToast.classList.add("show");
  toastTimer = setTimeout(() => cartToast.classList.remove("show"), 2500);
}

/* =============================================
   19. CLEAR FILTERS
============================================= */
function clearAllFilters() {
  document.querySelectorAll(".cat-filter,.brand-filter,.rating-filter,.disc-filter,.price-preset").forEach(el => el.checked = false);
  document.querySelectorAll(".s-pill,.col-swatch").forEach(el => el.classList.remove("active"));
  ["newArrToggle","offersToggle","assuredToggle"].forEach(id => { const el = document.getElementById(id); if (el) el.checked = false; });
  priceMinRange.value = 100; priceMaxRange.value = 5000; updateSlider();
  globalSearch.value = ""; if (searchClear) searchClear.style.display = "none";
  searchSugg.classList.remove("open");
  state.filters = { search:"", categories:[], brands:[], ratings:[], priceMin:100, priceMax:5000, discount:0, newOnly:false, offersOnly:false, assuredOnly:false, sizes:[], colors:[] };
  updateActiveFiltersBar(); applyFilters();
  showToast("All filters cleared", "bi-x-circle-fill");
}
clearAllBtn.addEventListener("click", clearAllFilters);
if (resetFiltersBtn) resetFiltersBtn.addEventListener("click", clearAllFilters);

/* =============================================
   20. GLOBAL SEARCH + SUGGESTIONS
============================================= */
const SUGGS = ["Anarkali Kurta","Silk Saree","Lehenga Choli","Floral Dress","Palazzo Pants","Denim Jeans","Casual Shirt","Sweatshirt","Track Jacket","Dupattas","Cotton Kurti","Embroidered Saree","Block Print","Georgette Gown"];
let searchTimer = null;
globalSearch.addEventListener("input", () => {
  const val = globalSearch.value.trim();
  if (searchClear) searchClear.style.display = val ? "block" : "none";
  if (val.length >= 1) {
    const matches = SUGGS.filter(s => s.toLowerCase().includes(val.toLowerCase()));
    if (matches.length) {
      searchSugg.innerHTML = matches.slice(0, 6).map(s =>
        `<div class="sugg-item" onclick="selectSugg('${s}')"><i class="bi bi-search"></i> ${s.replace(new RegExp(val,"gi"), m => `<strong>${m}</strong>`)}</div>`
      ).join("");
      searchSugg.classList.add("open");
    } else { searchSugg.classList.remove("open"); }
  } else { searchSugg.classList.remove("open"); }
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { state.filters.search = val; applyFilters(); }, 300);
});
function selectSugg(val) {
  globalSearch.value = val; searchSugg.classList.remove("open");
  state.filters.search = val; applyFilters();
}
document.addEventListener("click", e => {
  if (!e.target.closest("#navSearchWrap")) searchSugg.classList.remove("open");
});
if (searchClear) searchClear.addEventListener("click", () => {
  globalSearch.value = ""; searchClear.style.display = "none";
  searchSugg.classList.remove("open"); state.filters.search = ""; applyFilters();
});
if (navSearchBtn) navSearchBtn.addEventListener("click", () => {
  state.filters.search = globalSearch.value.trim();
  searchSugg.classList.remove("open");
  applyFilters();
  window.scrollTo({ top: productGrid.offsetTop - 150, behavior: 'smooth' });
});
globalSearch.addEventListener("keydown", e => {
  if (e.key === "Enter") { state.filters.search = globalSearch.value.trim(); searchSugg.classList.remove("open"); applyFilters(); }
});

/* =============================================
   21. MEGA MENU — TWO PANEL HOVER
============================================= */
document.querySelectorAll(".mega-left-item").forEach(item => {
  item.addEventListener("mouseenter", () => {
    const panelId = item.dataset.panel;
    const parent  = item.closest(".mega-two-panel");
    if (!parent) return;
    parent.querySelectorAll(".mega-left-item").forEach(i => i.classList.remove("active"));
    parent.querySelectorAll(".mega-panel").forEach(p => p.classList.remove("active"));
    item.classList.add("active");
    const panel = document.getElementById("panel-" + panelId);
    if (panel) panel.classList.add("active");
  });
});

/* Mega-menu link shortcuts → apply category filter */
document.querySelectorAll("[data-fc], .cat-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const cat = link.dataset.fc || link.textContent.trim();
    
    // Normalize category name (remove &amp;, extra spaces)
    const normalizedCat = cat.replace(/&amp;/g, '&').replace(/\s+/g, ' ');
    
    // Handle "Popular" (clear all filters)
    if (normalizedCat === "Popular") {
      clearAllFilters();
      return;
    }
    
    // Clear all existing category filters first
    document.querySelectorAll(".cat-filter").forEach(c => c.checked = false);
    
    // Try to find matching checkbox in sidebar
    const cb = Array.from(document.querySelectorAll(".cat-filter")).find(c => 
      c.value.toLowerCase() === normalizedCat.toLowerCase() || 
      normalizedCat.toLowerCase().includes(c.value.toLowerCase()) ||
      c.value.toLowerCase().includes(normalizedCat.toLowerCase())
    );

    if (cb) {
      cb.checked = true;
      state.filters.categories = [cb.value];
    } else {
      // Fallback: If no checkbox matches, filter directly by the text
      state.filters.categories = [normalizedCat];
    }
    
    // Update active filters bar and apply
    updateActiveFiltersBar();
    applyFilters();
    
    // Scroll to results
    window.scrollTo({ top: productGrid.offsetTop - 150, behavior: 'smooth' });
    
    showToast("Showing: " + normalizedCat, "bi-funnel-fill");
  });
});

/* =============================================
   21. SEARCH DROPDOWN (Synced with index.html)
============================================= */
function closeSearch() {
  const c = document.getElementById("searchContainer");
  if (!c) return;
  c.classList.add("hidden");
}

function toggleSearch() {
  const c = document.getElementById("searchContainer");
  if (!c) return;
  const isHidden = c.classList.contains("hidden");
  if (!isHidden) {
    closeSearch();
    return;
  }
  c.classList.remove("hidden");
  const input = document.getElementById("searchInput");
  if (input) setTimeout(() => input.focus(), 0);
}

function handleGlobalSearch() {
  const input = document.getElementById("searchInput");
  const q = input?.value?.trim() || "";
  if (!q) {
    showToast("Type something to search", "bi-exclamation-circle");
    input?.focus?.();
    return;
  }
  
  state.filters.search = q;
  applyFilters();
  closeSearch();
  
  const grid = document.getElementById("productGrid");
  if (grid) {
    window.scrollTo({ top: grid.offsetTop - 150, behavior: 'smooth' });
  }
  
  showToast(`Searching: ${q}`, "bi-search");
}

// Close search on Escape or clicking outside
document.addEventListener("keydown", e => { if (e.key === "Escape") closeSearch(); });
document.addEventListener("click", e => {
  const c = document.getElementById("searchContainer");
  if (!c || c.classList.contains("hidden")) return;
  const nav = document.getElementById("mainNav");
  if (nav && !nav.contains(e.target)) closeSearch();
});

/* =============================================
   22. QUICK VIEW MODAL
============================================= */
function openQuickView(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  document.getElementById("qvImg").src = p.img1;
  document.getElementById("qvBrand").textContent = p.brand;
  document.getElementById("qvTitle").textContent = p.title;
  const chipBg = p.rating >= 4 ? "#388e3c" : p.rating >= 3 ? "#f57c00" : "#d32f2f";
  document.getElementById("qvRating").innerHTML =
    `<span class="rating-chip" style="background:${chipBg}">${p.rating} <i class="bi bi-star-fill"></i></span>
     <span class="rating-count">(${p.reviews.toLocaleString("en-IN")} reviews)</span>`;
  document.getElementById("qvPrice").innerHTML =
    `<span class="qv-price-now">₹${p.price.toLocaleString("en-IN")}</span>
     <span class="qv-price-orig">₹${p.orig.toLocaleString("en-IN")}</span>
     <span class="qv-price-off">${p.discount}% OFF</span>`;
  document.getElementById("qvSizes").innerHTML =
    (p.sizes || ["S","M","L","XL"]).map((s,i) =>
      `<button class="qv-size-btn ${i===1?"active":""}"
               onclick="this.parentNode.querySelectorAll('.qv-size-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">${s}</button>`
    ).join("");
  document.getElementById("qvColors").innerHTML =
    (p.colors || ["#1a1a1a"]).map((c,i) =>
      `<div class="qv-col-dot ${i===0?"active":""}" style="background:${c}"
            onclick="this.parentNode.querySelectorAll('.qv-col-dot').forEach(d=>d.classList.remove('active'));this.classList.add('active')"></div>`
    ).join("");
  const badges = [p.fewLeft ? `<span class="badge badge-few"><i class="bi bi-lightning-fill"></i> Few Left</span>` : "",
    p.trending ? `<span class="badge badge-trending">Trending</span>` : "", p.isNew ? `<span class="badge badge-new">New</span>` : ""].filter(Boolean).join("");
  document.getElementById("qvTopBadge").innerHTML = badges;
  document.getElementById("qvCartBtn").onclick = (e) => { addToCart(id, e); qvOverlay.classList.remove("open"); document.body.style.overflow = ""; };
  document.getElementById("qvWishBtn").onclick = () => toggleWishlist(id);
  qvOverlay.classList.add("open"); document.body.style.overflow = "hidden";
}
qvClose.addEventListener("click", () => { qvOverlay.classList.remove("open"); document.body.style.overflow = ""; });
qvOverlay.addEventListener("click", e => { if (e.target === qvOverlay) { qvOverlay.classList.remove("open"); document.body.style.overflow = ""; } });
document.addEventListener("keydown", e => { if (e.key === "Escape") { qvOverlay.classList.remove("open"); document.body.style.overflow = ""; } });

/* =============================================
   23. BRAND SEARCH IN SIDEBAR
============================================= */
brandSearch.addEventListener("input", () => {
  const q = brandSearch.value.toLowerCase();
  document.querySelectorAll(".brand-filter").forEach(cb => {
    const lbl = cb.closest("label");
    if (lbl) lbl.style.display = lbl.textContent.toLowerCase().includes(q) ? "" : "none";
  });
});

/* =============================================
   24. SCROLL — NAVBAR EFFECT
============================================= */
window.addEventListener("scroll", () => {
  const header = document.getElementById("mainHeader");
  if (header) header.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

/* =============================================
   25. WHEEL / SPIN COUPON (original kept)
============================================= */
const cups = ["10% OFF","15% OFF","FREE SHIP","5% OFF","20% OFF","LUCKY!","₹100 OFF","TRY AGAIN"];
const cols = ["#9b3a22","#8b5cf6","#0ea5e9","#ec4899","#10b981","#f59e0b","#ef4444","#BFC9B3"];
let spinning = false, curA = 0;

function drawW() {
  const cv = document.getElementById("wCv"); if (!cv) return;
  const x = cv.getContext("2d"), cx=110, cy=110, r=104, sl=(2*Math.PI)/8;
  x.clearRect(0,0,220,220);
  cups.forEach((l,i) => {
    const s=i*sl+curA, e=s+sl;
    x.beginPath(); x.moveTo(cx,cy); x.arc(cx,cy,r,s,e); x.closePath();
    x.fillStyle=cols[i]; x.fill();
    x.strokeStyle="rgba(255,255,255,.5)"; x.lineWidth=1.5; x.stroke();
    x.save(); x.translate(cx,cy); x.rotate(s+sl/2);
    x.textAlign="right"; x.fillStyle="#fff";
    x.font="bold 11px Montserrat,sans-serif"; x.fillText(l,r-8,4); x.restore();
  });
  x.beginPath(); x.arc(cx,cy,22,0,2*Math.PI); x.fillStyle="#fff"; x.fill();
  x.beginPath(); x.arc(cx,cy,16,0,2*Math.PI);
  const g=x.createRadialGradient(cx,cy,2,cx,cy,16);
  g.addColorStop(0,"#9b3a22"); g.addColorStop(1,"#5b1e10");
  x.fillStyle=g; x.fill();
}
function openW() { document.getElementById("wOv").classList.add("on"); drawW(); }
function closeW() {
  document.getElementById("wOv").classList.remove("on");
  document.getElementById("cRes").textContent = "";
  document.getElementById("sBtn").disabled = false; spinning = false;
}
function doSpin() {
  if (spinning) return; spinning = true;
  document.getElementById("sBtn").disabled = true;
  document.getElementById("cRes").textContent = "";
  const extra = 360*(5+Math.floor(Math.random()*5)), land = Math.random()*360;
  const total = (extra+land)*Math.PI/180;
  const dur=4200, st=performance.now(), sa=curA;
  function af(now) {
    const el=now-st, p=Math.min(el/dur,1), e=1-Math.pow(1-p,4);
    curA=sa+total*e; drawW();
    if (p<1) { requestAnimationFrame(af); }
    else {
      spinning=false;
      const norm=((2*Math.PI)-(curA%(2*Math.PI)));
      const idx=Math.floor(norm/((2*Math.PI)/8))%8;
      const w=cups[idx];
      document.getElementById("cRes").textContent = w==="TRY AGAIN" ? "Better luck next time!" : "You won: "+w+"!";
      document.getElementById("sBtn").disabled = false;
    }
  }
  requestAnimationFrame(af);
}

/* =============================================
   26. THEME TOGGLE (Synced with index.html)
============================================= */
let telphaDark = localStorage.getItem('auraDarkMode') === 'true';

function applyTelphaTheme(isDark) {
  document.body.style.background = isDark ? '#1a0d06' : '#faf9f7';
  document.body.style.color = isDark ? '#f0e8e0' : '#1a0d06';
  document.documentElement.classList.toggle('dark', isDark);

  const tIco = document.getElementById('tIco');
  if (!tIco) return;

  tIco.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars';
  tIco.style.transform = isDark ? 'rotate(180deg)' : 'rotate(0deg)';
}

function toggleT() {
  telphaDark = !telphaDark;
  localStorage.setItem('auraDarkMode', String(telphaDark));
  applyTelphaTheme(telphaDark);
}

/* =============================================
   27. INITIALIZE
============================================= */
function init() {
  applyFilters();
  applyTelphaTheme(telphaDark);
}
init();
