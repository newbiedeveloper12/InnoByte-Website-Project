var rentalItems = JSON.parse(localStorage.getItem("rentmateCheckout") || "[]");
if (rentalItems.length === 0) {
  rentalItems = window.RentMate.getCart();
}
if (rentalItems.length > 1) {
  rentalItems = [rentalItems[0]];
}

var rentalItemsContainer = document.querySelector("#rentalItems");
if (rentalItems.length === 0) {
  rentalItemsContainer.innerHTML = "<p>Your cart is empty. <a href='../products/products.html'>Browse products</a>.</p>";
} else {
  var rentalItem = rentalItems[0];
  rentalItemsContainer.innerHTML = '<div class="rent-item card rental-line-item">' +
    '<img src="' + rentalItem.image + '" alt="' + rentalItem.name + '">' +
    '<div><h3>' + rentalItem.name + '</h3>' +
    '<p>₱' + rentalItem.price + '/hour</p>' +
    '<div class="seller-line"><img class="seller-avatar" src="../profile_icon.svg" alt="">' +
    '<span>Posted by<br><strong>' + rentalItem.seller + '</strong></span></div></div></div>';
}

function calculateRentalTotal() {
  var hours = Number(document.querySelector("#hours").value) || 0;
  var total = 0;
  if (rentalItems.length > 0) {
    total = rentalItem.price * rentalItem.quantity * hours;
  }
  document.querySelector("#rentalTotal").textContent = "₱" + total;
  document.querySelector("#rentalBreakdown").textContent = hours + " hour(s) × hourly rental rate";
}

document.querySelector("#hours").addEventListener("input", calculateRentalTotal);
document.querySelector("#verifyId").addEventListener("click", function() {
  alert("DOrSU ID verification placeholder: submitted for review.");
});
document.querySelector("#rentalForm").addEventListener("submit", function(event) {
  event.preventDefault();
  if (rentalItems.length === 0) {
    alert("Please add a product before confirming.");
    return;
  }
  window.RentMate.finishRental(rentalItem.name);
  localStorage.removeItem("rentmateCheckout");
  alert("Rental request submitted successfully.");
  window.location.href = "../homepage/home_page.html";
});

calculateRentalTotal();
