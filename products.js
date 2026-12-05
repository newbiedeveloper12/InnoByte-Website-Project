var products = window.RentMate.catalog;
var categories = window.RentMate.categoryNames;
var categoryFilter = document.querySelector("#categoryFilter");
var productSearch = document.querySelector("#productSearch");
var productCatalog = document.querySelector("#productCatalog");

for (var category in categories) {
  categoryFilter.innerHTML += '<option value="' + category + '">' + categories[category] + '</option>';
}

function showProducts() {
  var searchText = productSearch.value.toLowerCase();
  var selectedCategory = categoryFilter.value;
  var productHTML = "";

  for (var i = 0; i < products.length; i++) {
    var product = products[i];
    var matchesSearch = product[0].toLowerCase().indexOf(searchText) !== -1;
    var matchesCategory = selectedCategory === "all" || product[1] === selectedCategory;

    if (matchesSearch && matchesCategory) {
      productHTML += '<article class="card product-card">' +
        '<img src="products-images/' + product[2] + '" alt="' + product[0] + '">' +
        '<div class="card-body">' +
        '<h3>' + product[0] + '</h3>' +
        '<p>' + categories[product[1]] + '</p>' +
        '<strong class="price">₱' + product[3] + '/hour</strong>' +
        '<button class="button" type="button" data-select data-name="' + product[0] +
        '" data-price="' + product[3] + '" data-category="' + product[1] +
        '" data-image="../products/products-images/' + product[2] +
        '" data-seller="' + product[4] + '">Select Item</button>' +
        '</div></article>';
    }
  }

  if (productHTML === "") {
    productHTML = "<p>No products match your search.</p>";
  }
  productCatalog.innerHTML = productHTML;
}

productSearch.addEventListener("input", showProducts);
categoryFilter.addEventListener("change", showProducts);
showProducts();
