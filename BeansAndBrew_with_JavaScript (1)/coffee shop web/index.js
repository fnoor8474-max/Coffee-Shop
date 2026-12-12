// Beans&Brew - Main JavaScript

// Cart data is loaded from localStorage so it stays saved after refresh.
let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("beansBrewCart")) || [];
} catch (error) {
    cart = [];
}

// Save the latest cart in the browser.
function saveCart() {
    localStorage.setItem("beansBrewCart", JSON.stringify(cart));
}

// Create the cart box on every page.
function createCartBox() {
    let cartBox = document.createElement("div");
    cartBox.id = "cartBox";

    cartBox.style.cssText = `
        position: fixed;
        right: 20px;
        bottom: 20px;
        width: 280px;
        max-height: 65vh;
        overflow-y: auto;
        padding: 15px;
        background: #f3e4d0;
        color: #3e1b02;
        border: 2px solid #6e3207;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        font-family: Arial, sans-serif;
    `;

    document.body.appendChild(cartBox);
    showCart();
}

// Display all cart items.
function showCart() {
    let cartBox = document.getElementById("cartBox");

    if (!cartBox) {
        return;
    }

    cartBox.innerHTML = "";

    let heading = document.createElement("h3");
    heading.textContent = "Your Shopping Cart";
    cartBox.appendChild(heading);

    let totalItems = 0;

    cart.forEach(function(item) {
        totalItems += item.quantity;

        let itemRow = document.createElement("div");
        itemRow.style.cssText = "padding: 8px 0; border-bottom: 1px solid #b79e7f;";

        let itemName = document.createElement("p");
        itemName.textContent = item.name + " x " + item.quantity;
        itemRow.appendChild(itemName);

        let removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.style.cssText = "margin-top: 5px; padding: 4px 10px; cursor: pointer;";
        removeButton.addEventListener("click", function() {
            removeFromCart(item.name);
        });

        itemRow.appendChild(removeButton);
        cartBox.appendChild(itemRow);
    });

    let count = document.createElement("p");
    count.style.marginTop = "10px";
    count.textContent = "Total items: " + totalItems;
    cartBox.appendChild(count);

    if (cart.length === 0) {
        let emptyMessage = document.createElement("p");
        emptyMessage.textContent = "Your cart is empty.";
        cartBox.appendChild(emptyMessage);
    }

    let clearButton = document.createElement("button");
    clearButton.textContent = "Clear Cart";
    clearButton.style.cssText = "margin-top: 10px; padding: 7px 12px; cursor: pointer;";
    clearButton.addEventListener("click", clearCart);
    cartBox.appendChild(clearButton);
}

// Add a product to the cart.
function addToCart(productName) {
    let existingProduct = cart.find(function(item) {
        return item.name === productName;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: productName,
            quantity: 1
        });
    }

    saveCart();
    showCart();
    alert(productName + " added to your cart!");
}

// Remove a product from the cart.
function removeFromCart(productName) {
    cart = cart.filter(function(item) {
        return item.name !== productName;
    });

    saveCart();
    showCart();
}

// Remove all products.
function clearCart() {
    cart = [];
    saveCart();
    showCart();
}

// Add an Add to Cart button to menu products.
// Home page category cards are skipped because they are links to other pages.
function addProductButtons() {
    let productCards = document.querySelectorAll(".card > div");

    productCards.forEach(function(card) {
        let productLink = card.querySelector("a");
        let productHeading = card.querySelector("h3");

        if (productLink || !productHeading) {
            return;
        }

        let productName = productHeading.textContent.trim();

        let addButton = document.createElement("button");
        addButton.textContent = "Add to Cart";
        addButton.style.cssText = `
            margin: 10px;
            padding: 8px 14px;
            background: #b79e7f;
            color: #3e1b02;
            border: 1px solid bisque;
            border-radius: 6px;
            cursor: pointer;
        `;

        addButton.addEventListener("click", function() {
            addToCart(productName);
        });

        card.appendChild(addButton);
    });
}

// Search products or categories on the current page.
function searchProducts() {
    let searchInput = document.getElementById("search");
    let productCards = document.querySelectorAll(".card > div");

    if (!searchInput || productCards.length === 0) {
        return;
    }

    let searchValue = searchInput.value.trim().toLowerCase();
    let visibleProducts = 0;

    productCards.forEach(function(card) {
        let productName = card.textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            card.style.display = "";
            visibleProducts++;
        } else {
            card.style.display = "none";
        }
    });

    let oldMessage = document.getElementById("noResultsMessage");

    if (oldMessage) {
        oldMessage.remove();
    }

    if (visibleProducts === 0) {
        let message = document.createElement("p");
        message.id = "noResultsMessage";
        message.textContent = "Sorry! No matching item found.";
        message.style.cssText = "text-align:center; color:#3e1b02; padding:20px;";
        document.querySelector(".card").after(message);
    }
}

// Connect the search button and Enter key.
function setupSearch() {
    let searchInput = document.getElementById("search");
    let searchButton = document.querySelector(".navbar button");

    if (searchButton) {
        searchButton.addEventListener("click", searchProducts);
    }

    if (searchInput) {
        searchInput.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                searchProducts();
            }
        });

        searchInput.addEventListener("input", searchProducts);
    }
}

// Run the website features after the HTML has loaded.
document.addEventListener("DOMContentLoaded", function() {
    addProductButtons();
    createCartBox();
    setupSearch();
});
