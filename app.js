(() => {
const catalog = [
  ["Laptop","electronics","Laptop.jpg",45],["Tablet","electronics","Tablet.jpg",35],["Projector","electronics","Projector.jpg",60],
  ["Camera","electronics","Camera.jpg",50],["Drone","electronics","Drone.jpg",65],["Monitor","electronics","Monitor.jpg",40],
  ["Router","electronics","Router.jpg",25],["Scanner","electronics","Scanner.jpg",30],["Microphone","electronics","Microphone.jpg",35],
  ["Webcam","electronics","Webcam.jpg",25],["Action Camera","electronics","action_camera.jpg",55],["Keyboard","electronics","Keyboard.jpg",20],
  ["Mouse","electronics","Mouse.jpg",15],["USB Flash Drive","electronics","USB_Flas_Drive.jpg",10],["USB Hub","electronics","USB_Hub.jpg",10],
  ["Smart Watch","electronics","Smart-watch.jpg",25],["Stylus Pen","accessories","Stylus_pen.jpg",10],["Card Reader","electronics","card_reader.jpg",10],
  ["External Hard Drive","electronics","external_hard_drive.jpg",30],["Mini Printer","electronics","mini_printer.jpg",25],
  ["Scientific Calculator","school","scientificcalculator.jpg",15],["Basic Calculator","school","basiccalculator.jpg",10],
  ["Binder Set","school","binderset.jpg",12],["Clipboard","school","clipboard.jpg",8],["Compass Set","school","compassset.jpg",12],
  ["T-Square","school","t-square.jpg",12],["Drafting Scale","school","draftingscale.jpg",10],["Architect Scale","school","architectscale.jpg",10],
  ["Drawing Tablet","school","drawing_tablet.jpg",25],["Cutting Mat","school","cuttingmat.jpg",10],["Easel","school","easel.jpg",20],
  ["Paint Set","school","paintset.jpg",15],["Brush Set","school","brushset.jpg",12],["Poster Board Set","school","posterboardset.jpg",15],
  ["Whiteboard","school","whiteboard.jpg",20],["Whiteboard Markers","school","whiteboardmarkers.jpg",8],["Cable Organizer","accessories","cable_organizer.jpg",8],
  ["HDMI Cable","electronics","hdmi_cable.jpg",10],["Laptop Stand","accessories","laptop_stand.jpg",12],["Laptop Bag","accessories","laptop_bag.jpg",15],
  ["Memory Card","electronics","memory_card.jpg",10],["Phone Tripod","accessories","phone_tripod.jpg",12],["Ring Light","accessories","ring_light.jpg",20],
  ["Phone Case","accessories","phone_case.jpg",8],["Headphones","accessories","head_phones.jpg",18],["Portable Speaker","electronics","portable_speaker.jpg",20],
  ["Karaoke Microphone","music","karaokemic.jpg",25],["Music Stand","music","musicstand.jpg",10],["Guitar","music","guitar.jpg",35],
  ["Ukulele","music","ukulele.jpg",25],["Cajon","music","cajon.jpg",30],["Keyboard Piano","music","keyboardpiano.jpg",45],
  ["Badminton Racket","sports","badmintonracket.jpg",20],["Basketball","sports","basketball.jpg",15],["Volleyball","sports","voleyball.jpg",15],
  ["Football","sports","football.jpg",15],["Table Tennis Paddle","sports","tabletennispaddle.jpg",12],["Tennis Racket","sports","tennisracket.jpg",20],
  ["Dumbbells","sports","dumbbells.jpg",20],["Jump Rope","sports","jumprope.jpg",8],["Yoga Mat","sports","yogamat.jpg",10],
  ["Resistance Bands","sports","resistancebands.jpg",12],["Frisbee","sports","frisbee.jpg",8],["Swimming Goggles","sports","swimgoggles.jpg",10],
  ["Bicycle","sports","bicycle.jpg",50],["Skateboard","sports","skateboard.jpg",25],["Helmet","sports","helmet.jpg",12],
  ["Chess Set","games","chessset.jpg",12],["Board Game","games","boardgame.jpg",15],["Playing Cards","games","playingcards.jpg",8],
  ["Game Controller","games","gamecontroller.jpg",18],
  ["Camping Tent","outdoor","campingtent.jpg",60],["Sleeping Bag","outdoor","sleepingbag.jpg",30],["Hiking Bag","outdoor","hikingbag.jpg",25],
  ["Cooler Bag","outdoor","coolerbag.jpg",20],["Raincoat","outdoor","raincoat.jpg",15],["Umbrella","outdoor","umbrella.jpg",10],
  ["Flashlight","outdoor","flashlight.jpg",12],
  ["Blender","appliances","blender.jpg",20],["Rice Cooker","appliances","ricecooker.jpg",25],["Electric Kettle","appliances","electrickettle.jpg",20],
  ["Hot Plate","appliances","hotplate.jpg",30],["Electric Fan","appliances","electricfan.jpg",25],["Hair Dryer","appliances","hairdryer.jpg",15],
  ["Iron","appliances","iron.jpg",15],["Toaster","appliances","toaster.jpg",15],["Desk Lamp","appliances","desk_lamp.jpg",12],
  ["Extension Cord","appliances","extension_cord.jpg",10],["Power Bank","accessories","powerbank.jpg",15]
];

const categoryNames = {electronics:"Electronics", accessories:"Accessories", school:"School Supplies", sports:"Sports", music:"Music", games:"Games", outdoor:"Outdoor", appliances:"Appliances"};
const sampleSellerNames = [
  "Student Seller 1 (DOrSU)",
  "Instructor Seller 1 (DOrSU)",
  "Student Seller 2 (DOrSU)",
  "Instructor Seller 2 (DOrSU)"
];
catalog.forEach(item => item.push(sampleSellerNames[Math.floor(Math.random() * sampleSellerNames.length)]));

function initializePage() {
  const menuButton = document.querySelector(".nav-toggle");
  if (menuButton) {
    menuButton.addEventListener("click", function() {
      const menu = document.querySelector(".nav-links");
      const isOpen = menu.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", isOpen);
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuButton.textContent = isOpen ? "×" : "☰";
    });
  }

  document.querySelectorAll("[data-auth-open]").forEach(button => {
    button.addEventListener("click", () => openAuth(button.dataset.authTab));
  });
  document.querySelectorAll("[data-auth-close]").forEach(button => button.addEventListener("click", closeAuth));
  document.querySelectorAll("[data-tab]").forEach(button => {
    button.addEventListener("click", () => switchAuthTab(button.dataset.tab));
  });

  const authBackdrop = document.querySelector("#authBackdrop");
  if (authBackdrop) {
    authBackdrop.addEventListener("click", event => {
      if (event.target === authBackdrop) closeAuth();
    });
  }

  const loginForm = document.querySelector("#loginForm");
  const signupForm = document.querySelector("#signupForm");
  if (loginForm) loginForm.addEventListener("submit", event => submitAuth(event, "Logged in."));
  if (signupForm) signupForm.addEventListener("submit", event => submitAuth(event, "Account created."));

  document.addEventListener("click", function(event) {
    const button = event.target.closest("[data-select]");
    if (!button) return;
    showProductSelection({
      name: button.dataset.name,
      price: Number(button.dataset.price),
      image: button.dataset.image,
      category: button.dataset.category,
      seller: button.dataset.seller
    });
  });

  const selectionClose = document.querySelector("[data-selection-close]");
  const selectionAdd = document.querySelector("[data-selection-add]");
  const selectionBackdrop = document.querySelector("#selectionBackdrop");
  if (selectionClose) selectionClose.addEventListener("click", closeSelection);
  if (selectionBackdrop) {
    selectionBackdrop.addEventListener("click", event => {
      if (event.target === selectionBackdrop) closeSelection();
    });
  }
  if (selectionAdd) {
    selectionAdd.addEventListener("click", function() {
      if (!selectedProduct) return;
      addToCart(selectedProduct);
      closeSelection();
    });
  }

  const cartOpen = document.querySelector("[data-cart-open]");
  const cartClose = document.querySelector("[data-cart-close]");
  if (cartOpen) cartOpen.addEventListener("click", openCart);
  if (cartClose) cartClose.addEventListener("click", closeCart);

  const contactForm = document.querySelector("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
      event.preventDefault();
      alert("Thank you. Your message has been recorded.");
      contactForm.reset();
    });
  }
  updateCart();
}

let selectedProduct = null;
function showProductSelection(item) {
  if (!item.seller) {
    item.seller = sampleSellerNames[Math.floor(Math.random() * sampleSellerNames.length)];
  }
  selectedProduct = item;
  document.querySelector("#selectionImage").src = item.image;
  document.querySelector("#selectionImage").alt = item.name;
  document.querySelector("#selectionName").textContent = item.name;
  document.querySelector("#selectionCategory").textContent = categoryNames[item.category] || "";
  document.querySelector("#selectionPrice").textContent = `₱${item.price}/hour`;
  document.querySelector("#selectionSeller").textContent = item.seller || "Sample DOrSU Student";
  document.querySelector("#selectionBackdrop").classList.add("open");
}
function closeSelection() {
  selectedProduct = null;
  document.querySelector("#selectionBackdrop").classList.remove("open");
}

function submitAuth(e, message) {
  e.preventDefault();
  localStorage.setItem("rentmateUser", e.target.elements.name?.value || e.target.elements.email.value);
  closeAuth();
  alert(message);
}
function switchAuthTab(tab) {
  document.querySelectorAll("[data-tab]").forEach(x => x.classList.toggle("active", x.dataset.tab === tab));
  document.querySelectorAll(".auth-form").forEach(x => x.classList.remove("active"));
  document.querySelector(tab === "login" ? "#loginForm" : "#signupForm").classList.add("active");
}
function openAuth(tab = "login") {
  const backdrop = document.querySelector("#authBackdrop");
  if (!backdrop) return;
  switchAuthTab(tab);
  backdrop.classList.add("open");
}
function closeAuth() {
  const backdrop = document.querySelector("#authBackdrop");
  if (backdrop) backdrop.classList.remove("open");
}
function openCart() {
  const panel = document.querySelector("#cartPanel");
  if (panel) panel.classList.add("open");
}
function closeCart() {
  const panel = document.querySelector("#cartPanel");
  if (panel) panel.classList.remove("open");
}

function getCart() { return JSON.parse(localStorage.getItem("rentmateCart") || "[]"); }
function saveCart(cart) { localStorage.setItem("rentmateCart", JSON.stringify(cart)); updateCart(); }
function addToCart(item) {
  const cart = getCart();
  const found = cart.find(x => x.name === item.name);
  if (found) found.quantity += 1;
  else {
    item.quantity = 1;
    cart.push(item);
  }
  saveCart(cart);
  if (document.querySelector("#cartPanel")) {
    openCart();
  } else {
    const message = document.querySelector("#cartMessage");
    if (message) message.textContent = item.name + " added to your cart. Open Products to review it.";
  }
}
function finishRental(itemName) {
  const cart = getCart();
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === itemName) {
      cart.splice(i, 1);
      break;
    }
  }
  saveCart(cart);
}
function updateCart() {
  const cart = getCart();
  let totalItems = 0;
  for (let i = 0; i < cart.length; i++) {
    totalItems += cart[i].quantity;
  }
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = totalItems);
  const container = document.querySelector("#cartItems");
  if (!container) return;
  if (!cart.length) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }
  container.innerHTML = "";
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    container.innerHTML += `<div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info"><strong>${item.name}</strong><br>₱${item.price}/hour<br>Quantity: ${item.quantity}</div>
      <div class="cart-item-actions">
        <button class="button button-primary" type="button" data-rent="${i}">Rent This Item</button>
        <button class="button button-secondary" type="button" data-remove="${i}">Remove</button>
      </div>
    </div>`;
  }
  document.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", function() {
    const updatedCart = getCart();
    updatedCart.splice(Number(button.dataset.remove), 1);
    saveCart(updatedCart);
  }));
  document.querySelectorAll("[data-rent]").forEach(button => button.addEventListener("click", function() {
    const updatedCart = getCart();
    const selectedItem = updatedCart[Number(button.dataset.rent)];
    localStorage.setItem("rentmateCheckout", JSON.stringify([selectedItem]));
    window.location.href = "../rentnowpage/rentnowpage.html";
  }));
}

window.RentMate = {catalog, categoryNames, addToCart, getCart, showProductSelection, finishRental};
initializePage();
})();
