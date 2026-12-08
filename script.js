const CATEGORIES = {
  food: "Food & delicacies",
  souvenirs: "Souvenirs",
  handicrafts: "Handicrafts",
  products: "Local products"
};

const PRODUCTS = [
  {
    id: "lapaz-batchoy",
    name: "La Paz Batchoy",
    vendor: "Aling Nena's Batchoy House",
    address: "Stall 4, La Paz Public Market, La Paz, Iloilo City, Iloilo",
    category: "food",
    price: "₱120",
    unit: "per bowl",
    availability: "Daily, 7:00 AM – 8:00 PM",
    description: "Miki noodles in a rich pork-and-beef broth with chicharon, fried garlic, and a raw egg stirred in at the table. Cooked to order in the market where the dish began.",
    image: "batchoy.jpg",
    phone: "639171000101"
  },
  {
    id: "pancit-molo",
    name: "Pancit Molo",
    vendor: "Molo Heritage Kitchen",
    address: "12 San Pedro Street, Molo, Iloilo City",
    category: "food",
    price: "₱95",
    unit: "per bowl",
    availability: "Monday to Saturday, 10:00 AM – 6:00 PM",
    description: "A comforting soup filled with pork dumplings and shredded chicken.",
    image: "pancit-molo.jpg",
    phone: "639171000102"
  },
  {
    id: "piaya",
    name: "Piaya",
    vendor: "Tatay Ben's Piaya",
    address: "Jaro Public Market, Jaro, Iloilo City",
    category: "food",
    price: "₱85",
    unit: "pack of 6",
    availability: "Made daily; ships nationwide",
    description: "A thin, flaky flatbread filled with sweet muscovado sugar.",
    image: "piaya.jpg",
    phone: "639171000103"
  },
  {
    id: "biscocho",
    name: "Biscocho",
    vendor: "Biscocho ni Manang",
    address: "Iloilo Central Market, Iloilo City",
    category: "food",
    price: "₱70",
    unit: "250 g pack",
    availability: "Daily, 6:00 AM – 6:00 PM",
    description: "Twice-baked bread coated with butter and sugar.",
    image: "biscocho.jpg",
    phone: "639171000104"
  },
  {
    id: "hablon",
    name: "Hablon Shawl",
    vendor: "Miagao Hablon Weavers",
    address: "Weaving Center, Miagao, Iloilo",
    category: "handicrafts",
    price: "₱850",
    unit: "each",
    availability: "Made to order, 3–5 days",
    description: "A handwoven shawl made using traditional wooden looms.",
    image: "hablon.jpg",
    phone: "639171000105"
  },
  {
    id: "longganisa",
    name: "Vigan Longganisa",
    vendor: "Casa Vigan Deli",
    address: "Barangay Sto. Niño, Vigan, Ilocos Sur",
    category: "food",
    price: "₱180",
    unit: "pack of 10",
    availability: "Made daily; open 7:00 AM – 7:00 PM",
    description: "A flavorful local pork sausage known for its garlicky taste.",
    image: "longganisa.jpg",
    phone: "639171000106"
  },
  {
    id: "bagnet",
    name: "Bagnet",
    vendor: "Laoag Bagnet House",
    address: "Nangalisan West, Laoag, Ilocos Norte",
    category: "food",
    price: "₱260",
    unit: "500 g",
    availability: "Daily; pre-order for a whole slab",
    description: "Crispy deep-fried pork belly, a well-known Ilocano specialty.",
    image: "bagnet.jpg",
    phone: "639171000107"
  },
  {
    id: "ube",
    name: "Ube Halaya",
    vendor: "Highland Ube Kitchen",
    address: "Session Road, Baguio, Benguet",
    category: "products",
    price: "₱220",
    unit: "500 g jar",
    availability: "Daily; refrigerate after opening",
    description: "A creamy purple yam dessert cooked with milk and butter.",
    image: "ube-halaya.jpg",
    phone: "639171000108"
  },
  {
    id: "barako",
    name: "Kapeng Barako",
    vendor: "Amadeo Barako Roasters",
    address: "Amadeo Public Market, Amadeo, Cavite",
    category: "products",
    price: "₱250",
    unit: "250 g",
    availability: "Roasted weekly",
    description: "Strong and aromatic Liberica coffee grown in the Philippines.",
    image: "barako.jpg",
    phone: "639171000109"
  },
  {
    id: "bayong",
    name: "Buri Bayong",
    vendor: "Cavite Weavers Co-op",
    address: "Pulo ni Sara, Cavite City, Cavite",
    category: "souvenirs",
    price: "₱350",
    unit: "each",
    availability: "Made to order, 3 days",
    description: "A reusable market bag woven from buri palm strips.",
    image: "buri-bag.jpg",
    phone: "639171000110"
  },
  {
    id: "tablea",
    name: "Tablea",
    vendor: "Cebu Cacao Collective",
    address: "Carbon Market, Cebu City, Cebu",
    category: "products",
    price: "₱150",
    unit: "6 discs",
    availability: "Daily; ships nationwide",
    description: "Traditional cacao tablets used to prepare Filipino hot chocolate.",
    image: "tablea.jpg",
    phone: "639171000111"
  },
  {
    id: "daing",
    name: "Daing na Bisugo",
    vendor: "Taboan Seaside Catch",
    address: "Taboan Public Market, Cebu City, Cebu",
    category: "food",
    price: "₱180",
    unit: "250 g",
    availability: "Daily; morning catch arrives 5:00 AM",
    description: "Salted and sun-dried threadfin bream, a popular local seafood product.",
    image: "dried-fish.jpg",
    phone: "639171000112"
  },
  {
    id: "pili",
    name: "Pili Nuts",
    vendor: "Albay Pili Kitchen",
    address: "Legazpi City Public Market, Legazpi, Albay",
    category: "products",
    price: "₱210",
    unit: "200 g",
    availability: "Daily; ships nationwide",
    description: "Buttery pili nuts that are roasted, salted, or sweetened.",
    image: "pili-nuts.jpg",
    phone: "639171000113"
  },
  {
    id: "nito",
    name: "Nito Basket",
    vendor: "Palawan Nito Craft",
    address: "Baywalk Crafts Row, Puerto Princesa, Palawan",
    category: "handicrafts",
    price: "₱480",
    unit: "each",
    availability: "Made to order, 1 week",
    description: "A handmade basket woven from nito vines by local artisans.",
    image: "nito.jpg",
    phone: "639171000114"
  },
  {
    id: "muscovado",
    name: "Muscovado Sugar",
    vendor: "Antique Muscovado Mill",
    address: "San Jose Public Market, San Jose, Antique",
    category: "products",
    price: "₱120",
    unit: "500 g",
    availability: "Daily; ships nationwide",
    description: "Unrefined cane sugar with a rich molasses flavor.",
    image: "muscovado.jpg",
    phone: "639171000115"
  },
  {
    id: "pineapple",
    name: "Bukidnon Sweet Pineapple",
    vendor: "Manolo Fortich Highland Farms",
    address: "Camp Philips, Manolo Fortich, Bukidnon",
    category: "products",
    price: "₱90",
    unit: "per piece",
    availability: "Monday to Saturday, 8:00 AM – 5:00 PM",
    description: "Freshly harvested sweet highland pineapples from Bukidnon.",
    image: "pineapple.jpg",
    phone: "639171000116"
  },
  {
    id: "dairy",
    name: "Bukidnon Milk",
    vendor: "CMU Bukidnon Dairy",
    address: "Central Mindanao University, Maramag, Bukidnon",
    category: "products",
    price: "₱75",
    unit: "500ml per bottle",
    availability: "Monday to Saturday, 8:00 AM – 5:00 PM",
    description: "Freshly produced milk from local cows in Bukidnon.",
    image: "dairy.jpg",
    phone: "6396391000117"
  },
  {
    id: "cempedak",
    name: "Cempedak",
    vendor: "Brua Flores Ecofarm",
    address: "Bocboc, Don Carlos, Bukidnon",
    category: "food",
    price: "₱700",
    unit: "per kilo",
    availability: "September to October, Monday to Saturday, 8:00 AM – 5:00 PM",
    description: "A tropical fruit similar to jackfruit, known for its sweet aroma and taste. Don Carlos became the cempedak capital of",
    image: "cempedak.jpg",
    phone: "6396391000118"
  }
];

// State & DOM Elements
let selectedPlace = "All";
let selectedCategory = "all";

const grid = document.getElementById("product-grid");
const countText = document.getElementById("result-count");
const emptyMessage = document.getElementById("empty-message");
const placeSelect = document.getElementById("place-select");
const categoryButtons = document.querySelectorAll("#category-buttons .chip");

// Modal Elements
const modal = document.getElementById("product-modal");
const modalBox = document.querySelector(".mmodal-box");

// 1. RENDER PRODUCTS TO THE GRID
function renderProducts() {
  const filtered = PRODUCTS.filter(item => {
    const matchPlace = selectedPlace === "All" || item.address.includes(selectedPlace);
    const matchCat = selectedCategory === "all" || item.category === selectedCategory;
    return matchPlace && matchCat;
  });

  countText.textContent = `Showing ${filtered.length} local ${filtered.length === 1 ? "find" : "finds"}`;
  emptyMessage.hidden = filtered.length > 0;

  grid.innerHTML = filtered.map(item => `
    <article class="product-card" data-id="${item.id}">
      <img src="images/${item.image}" alt="${item.name}">
      <div class="card-info">
        <small>${CATEGORIES[item.category]}</small>
        <h3>${item.name}</h3>
        <small>${item.vendor}</small>
        <div class="card-bottom">
          <span class="price">${item.price} <small>${item.unit}</small></span>
          <span>View details →</span>
        </div>
      </div>
    </article>
  `).join("");
}

// 2. SHOW PRODUCT DETAILS MODAL (Triggered when clicking any product card)
function showProductDetails(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  document.getElementById("modal-image").src = `images/${product.image}`;
  document.getElementById("modal-image").alt = product.name;
  document.getElementById("modal-category").textContent = CATEGORIES[product.category];
  document.getElementById("modal-title").textContent = product.name;
  document.getElementById("modal-price").textContent = `${product.price} (${product.unit})`;
  document.getElementById("modal-description").textContent = product.description;
  document.getElementById("modal-vendor").textContent = product.vendor;
  document.getElementById("modal-address").textContent = product.address;
  document.getElementById("modal-availability").textContent = product.availability;
  document.getElementById("modal-contact").href = `tel:+${product.phone}`;

  modal.hidden = false;
  modalBox.classList.add("open");
}

function closeProductDetails() {
  modal.hidden = true;
  modalBox.classList.remove("open");
}

// 3. EVENT LISTENERS
// Click on a product card in the grid
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".product-card");
  if (card) showProductDetails(card.dataset.id);
});

// Close modal when clicking backdrop or '×' button
document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", closeProductDetails);
});

// Filter by Place
placeSelect.addEventListener("change", (e) => {
  selectedPlace = e.target.value;
  renderProducts();
});

// Filter by Category Chips
categoryButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedCategory = btn.dataset.category;
    renderProducts();
  });
});

// Featured cards quick-filter
document.querySelectorAll("[data-feature]").forEach(link => {
  link.addEventListener("click", () => {
    const cat = link.dataset.feature;
    const matchingChip = document.querySelector(`.chip[data-category="${cat}"]`);
    if (matchingChip) matchingChip.click();
  });
});

// Validate vendor form, clear inputs, and reveal confirmation message
const vendorForm = document.getElementById("vendor-form");
const formMessage = document.getElementById("form-message");

if (vendorForm && formMessage) {
  vendorForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!vendorForm.checkValidity()) {
      vendorForm.reportValidity();
      return;
    }

    formMessage.textContent = "Thank you! Your sample listing request has been received.";
    formMessage.hidden = false;
    formMessage.style.display = "block";
    vendorForm.reset();
  });
}

// Initial load
renderProducts();