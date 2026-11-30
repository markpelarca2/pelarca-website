const CATEGORIES = {
  food: "Food & delicacies",
  souvenirs: "Souvenirs",
  handicrafts: "Handicrafts",
  products: "Local products"
};


// 2. PRODUCTS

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
    address: "Specific street address not provided, Iloilo City, Iloilo",
    category: "food",
    price: "₱95",
    unit: "per bowl",
    availability: "Please contact vendor for availability",
    description: "A comforting soup filled with pork dumplings and shredded chicken.",
    image: "pancit-molo.jpg",
    phone: "639171000102"
  },
  {
    id: "piaya",
    name: "Piaya",
    vendor: "Tatay Ben's Piaya",
    address: "Specific street address not provided, Iloilo City, Iloilo",
    category: "food",
    price: "₱85",
    unit: "pack of 6",
    availability: "Please contact vendor for availability",
    description: "A thin, flaky flatbread filled with sweet muscovado sugar.",
    image: "piaya.jpg",
    phone: "639171000103"
  },
  {
    id: "biscocho",
    name: "Biscocho",
    vendor: "Biscocho ni Manang",
    address: "Specific street address not provided, Iloilo City, Iloilo",
    category: "food",
    price: "₱70",
    unit: "250 g pack",
    availability: "Please contact vendor for availability",
    description: "Twice-baked bread coated with butter and sugar.",
    image: "biscocho.jpg",
    phone: "639171000104"
  },
  {
    id: "hablon",
    name: "Hablon Shawl",
    vendor: "Miagao Hablon Weavers",
    address: "Specific street address not provided, Miagao, Iloilo",
    category: "handicrafts",
    price: "₱850",
    unit: "each",
    availability: "Please contact vendor for availability",
    description: "A handwoven shawl made using traditional wooden looms.",
    image: "hablon.jpg",
    phone: "639171000105"
  },
  {
    id: "longganisa",
    name: "Vigan Longganisa",
    vendor: "Casa Vigan Deli",
    address: "Specific street address not provided, Vigan, Ilocos Sur",
    category: "food",
    price: "₱180",
    unit: "pack of 10",
    availability: "Please contact vendor for availability",
    description: "A flavorful local pork sausage known for its garlicky taste.",
    image: "longganisa.jpg",
    phone: "639171000106"
  },
  {
    id: "bagnet",
    name: "Bagnet",
    vendor: "Laoag Bagnet House",
    address: "Specific street address not provided, Laoag, Ilocos Norte",
    category: "food",
    price: "₱260",
    unit: "500 g",
    availability: "Please contact vendor for availability",
    description: "Crispy deep-fried pork belly, a well-known Ilocano specialty.",
    image: "bagnet.jpg",
    phone: "639171000107"
  },
  {
    id: "ube",
    name: "Ube Halaya",
    vendor: "Highland Ube Kitchen",
    address: "Specific street address not provided, Baguio, Benguet",
    category: "products",
    price: "₱220",
    unit: "500 g jar",
    availability: "Please contact vendor for availability",
    description: "A creamy purple yam dessert cooked with milk and butter.",
    image: "ube-halaya.jpg",
    phone: "639171000108"
  },
  {
    id: "barako",
    name: "Kapeng Barako",
    vendor: "Amadeo Barako Roasters",
    address: "Specific street address not provided, Amadeo, Cavite",
    category: "products",
    price: "₱250",
    unit: "250 g",
    availability: "Please contact vendor for availability",
    description: "Strong and aromatic Liberica coffee grown in the Philippines.",
    image: "barako.jpg",
    phone: "639171000109"
  },
  {
    id: "bayong",
    name: "Buri Bayong",
    vendor: "Cavite Weavers Co-op",
    address: "Specific street address not provided, Cavite City, Cavite",
    category: "souvenirs",
    price: "₱350",
    unit: "each",
    availability: "Please contact vendor for availability",
    description: "A reusable market bag woven from buri palm strips.",
    image: "buri-bag.jpg",
    phone: "639171000110"
  },
  {
    id: "tablea",
    name: "Tablea",
    vendor: "Cebu Cacao Collective",
    address: "Specific street address not provided, Cebu City, Cebu",
    category: "products",
    price: "₱150",
    unit: "6 discs",
    availability: "Please contact vendor for availability",
    description: "Traditional cacao tablets used to prepare Filipino hot chocolate.",
    image: "tablea.jpg",
    phone: "639171000111"
  },
  {
    id: "daing",
    name: "Daing na Bisugo",
    vendor: "Taboan Seaside Catch",
    address: "Specific street address not provided, Cebu City, Cebu",
    category: "food",
    price: "₱180",
    unit: "250 g",
    availability: "Please contact vendor for availability",
    description: "Salted and sun-dried threadfin bream, a popular local seafood product.",
    image: "dried-fish.jpg",
    phone: "639171000112"
  },
  {
    id: "pili",
    name: "Pili Nuts",
    vendor: "Albay Pili Kitchen",
    address: "Specific street address not provided, Legazpi, Albay",
    category: "products",
    price: "₱210",
    unit: "200 g",
    availability: "Please contact vendor for availability",
    description: "Buttery pili nuts that are roasted, salted, or sweetened.",
    image: "pili-nuts.jpg",
    phone: "639171000113"
  },
  {
    id: "nito",
    name: "Nito Basket",
    vendor: "Palawan Nito Craft",
    address: "Specific street address not provided, Puerto Princesa, Palawan",
    category: "handicrafts",
    price: "₱480",
    unit: "each",
    availability: "Please contact vendor for availability",
    description: "A handmade basket woven from nito vines by local artisans.",
    image: "nito.jpg",
    phone: "639171000114"
  },
  {
    id: "muscovado",
    name: "Muscovado Sugar",
    vendor: "Antique Muscovado Mill",
    address: "Specific street address not provided, San Jose, Antique",
    category: "products",
    price: "₱120",
    unit: "500 g",
    availability: "Please contact vendor for availability",
    description: "Unrefined cane sugar with a rich caramel flavor.",
    image: "muscovado.jpg",
    phone: "639171000115"
  },
  {
    id: "cempedak",
    name: "Cempedak Fruit",
    vendor: "Flores Ecofarm Resort Club",
    address: "Specific street address not provided, Don Carlos, Bukidnon",
    category: "food",
    price: "₱800",
    unit: "1 kg",
    availability: "Please contact vendor for availability",
    description: "A tropical fruit related to jackfruit, known for its sweet and creamy flesh.",
    image: "cempedak.jpg",
    phone: "639177717574"
  },
  {
    id: "pineapple",
    name: "Pineapple Ice Cream",
    vendor: "Pine Coop Store",
    address: "Specific street address not provided, Manolo Fortich, Bukidnon",
    category: "food",
    price: "₱125",
    unit: "per piece",
    availability: "Please contact vendor for availability",
    description: "Creamy pineapple ice cream served inside a frozen mini pineapple shell.",
    image: "pineapple.jpg",
    phone: "639177183471"
  },
  {
    id: "milk",
    name: "Fresh Carabao Milk",
    vendor: "Bukidnon Dairy",
    address: "Specific street address not provided, Maramag, Bukidnon",
    category: "food",
    price: "₱70",
    unit: "1 liter",
    availability: "Please contact vendor for availability",
    description: "Fresh pasteurized carabao milk available in plain and chocolate flavors.",
    image: "dairy.jpg",
    phone: "639399169719"
  },
  {
    id: "binaki",
    name: "Binaki",
    vendor: "Quezon Central Market",
    address: "Specific street address not provided, Quezon, Bukidnon",
    category: "food",
    price: "₱15",
    unit: "per piece",
    availability: "Please contact vendor for availability",
    description: "A sweet steamed corn cake and a popular Bukidnon delicacy.",
    image: "binaki.jpg",
    phone: "639177716802"
  }
];


// 3. FILTER VARIABLES

let selectedPlace = "all";
let selectedCategory = "all";
let searchText = "";


// 4. GET PRODUCT INFORMATION

function getProduct(productId) {
  for (let i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id === productId) {
      return PRODUCTS[i];
    }
  }

  return null;
}


// 5. DISPLAY PRODUCTS

function showProducts() {
  let productGrid = document.getElementById("product-grid");
  let emptyMessage = document.getElementById("empty-message");
  let resultCount = document.getElementById("result-count");

  let output = "";
  let count = 0;

  for (let i = 0; i < PRODUCTS.length; i++) {
    let product = PRODUCTS[i];

    let matchesPlace =
      selectedPlace === "all" ||
      product.address.includes(selectedPlace);

    let matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    let searchContent = (
      product.name + " " +
      product.vendor + " " +
      product.address + " " +
      product.description
    ).toLowerCase();

    let matchesSearch =
      searchContent.includes(searchText.toLowerCase());

    if (matchesPlace && matchesCategory && matchesSearch) {
      count++;

      output += `
        <article class="product-card" data-product="${product.id}">
          <img src="images/${product.image}" alt="${product.name}">

          <div class="card-info">
            <small>${CATEGORIES[product.category]}</small>
            <h3>${product.name}</h3>
            <small> ${product.vendor}</small>

            <div class="card-bottom">
              <span class="price">${product.price}</span>
              <span>View details →</span>
            </div>
          </div>
        </article>
      `;
    }
  }

  productGrid.innerHTML = output;

  emptyMessage.hidden = count !== 0;
  productGrid.hidden = count === 0;

  resultCount.textContent = "Showing " + count + " local find(s)";
}


// 6. SEARCH PRODUCTS

document.getElementById("search-button").addEventListener("click", function () {
  searchText = document.getElementById("search-input").value.trim();
  showProducts();
});

document.getElementById("search-input").addEventListener("input", function () {
  searchText = this.value.trim();
  showProducts();
});


// 7. FILTER BY ADDRESS

document.getElementById("place-select").addEventListener("change", function () {
  selectedPlace = this.value;
  showProducts();
});


// 8. FILTER BY CATEGORY

document.getElementById("category-buttons").addEventListener("click", function (event) {
  let category = event.target.dataset.category;

  if (category) {
    selectedCategory = category;

    let buttons = document.querySelectorAll(".chip");

    for (let i = 0; i < buttons.length; i++) {
      buttons[i].classList.remove("active");
    }

    event.target.classList.add("active");

    showProducts();
  }
});


// 9. FILTER THROUGH FEATURED CARDS

let featuredCards = document.querySelectorAll("[data-feature]");

for (let i = 0; i < featuredCards.length; i++) {
  featuredCards[i].addEventListener("click", function () {
    selectedCategory = this.dataset.feature;

    let buttons = document.querySelectorAll(".chip");

    for (let j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove("active");

      if (buttons[j].dataset.category === selectedCategory) {
        buttons[j].classList.add("active");
      }
    }

    showProducts();
  });
}


// 10. OPEN PRODUCT DETAILS

function openProduct(productId) {
  let product = getProduct(productId);

  if (!product) {
    return;
  }

  document.getElementById("modal-image").src =
    "images/" + product.image;

  document.getElementById("modal-image").alt =
    product.name;

  document.getElementById("modal-category").textContent =
    CATEGORIES[product.category];

  document.getElementById("modal-title").textContent =
    product.name;

  document.getElementById("modal-price").textContent =
    product.price + " " + product.unit;

  document.getElementById("modal-description").textContent =
    product.description;

  document.getElementById("modal-vendor").textContent =
    product.vendor;

  document.getElementById("modal-address").textContent =
    product.address;

  document.getElementById("modal-availability").textContent =
    product.availability;

  document.getElementById("modal-contact").href =
    "tel:+" + product.phone;

  document.getElementById("product-modal").hidden = false;
  document.body.style.overflow = "hidden";
}


// 11. CLICK PRODUCT CARD

document.getElementById("product-grid").addEventListener("click", function (event) {
  let card = event.target.closest("[data-product]");

  if (card) {
    openProduct(card.dataset.product);
  }
});


// 12. CLOSE PRODUCT DETAILS

function closeProduct() {
  document.getElementById("product-modal").hidden = true;
  document.body.style.overflow = "";
}

let closeButtons = document.querySelectorAll("[data-close]");

for (let i = 0; i < closeButtons.length; i++) {
  closeButtons[i].addEventListener("click", closeProduct);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeProduct();
  }
});


// 13. VENDOR FORM

document.getElementById("vendor-form").addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("vendor-name").value.trim();
  let story = document.getElementById("vendor-story").value.trim();
  let message = document.getElementById("form-message");

  if (name === "" || story.length < 20) {
    message.textContent =
      "Please complete all fields and write at least 20 characters about your product.";

    message.hidden = false;
    return;
  }

  message.textContent =
    "Thank you, " + name + "! Your sample listing request has been received.";

  message.hidden = false;

  this.reset();
});


// 14. MOBILE NAVIGATION

let menuToggle = document.getElementById("menu-toggle");
let navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("open");
});

let navLinks = navMenu.querySelectorAll("a");

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    navMenu.classList.remove("open");
  });
}


// 15. START THE WEBSITE

showProducts();