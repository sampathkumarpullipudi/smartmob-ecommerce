/* ==========================================
   SMARTMOB - PREMIUM SHOPPING CART
========================================== */


// Get Current User Cart

function getCart() {

    return getSmartMobCart();

}


// Protect Product Text

function escapeCartHTML(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

}


// Display Cart Products

function displayCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartTotal =
        document.getElementById("cart-total");

    const cartItemCount =
        document.getElementById("cart-item-count");

    const cartSummaryCount =
        document.getElementById("cart-summary-count");

    const checkoutButton =
        document.getElementById("cart-checkout-btn");

    const cart = getCart();

    let total = 0;

    let totalQuantity = 0;


    // Calculate Total

    cart.forEach(item => {

        const quantity = Number(item.quantity) || 1;

        const price = Number(item.price) || 0;

        total += price * quantity;

        totalQuantity += quantity;

    });


    // Update Cart Summary

    cartTotal.textContent =
        total.toLocaleString("en-IN");

    cartSummaryCount.textContent =
        totalQuantity;

    cartItemCount.textContent =
        totalQuantity === 1
            ? "1 item"
            : totalQuantity + " items";

    checkoutButton.hidden = cart.length === 0;


    // Empty Shopping Cart

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="sm-empty-cart">

                <div class="sm-empty-cart-icon">

                    🛒

                </div>

                <h2>Your cart is empty</h2>

                <p>
                    Explore our products and find
                    your next favourite device.
                </p>

                <a href="products.html"
                   class="sm-empty-cart-btn">

                    Start Shopping

                </a>

            </div>

        `;

        return;

    }


    // Generate Cart Items

    cartItems.innerHTML = cart.map(item => {

        const quantity = Number(item.quantity) || 1;

        const price = Number(item.price) || 0;

        const itemTotal = price * quantity;

        return `

            <div class="cart-item">


                <!-- Product Image -->

                <a href="product-details.html?id=${encodeURIComponent(item.id)}"
                   class="sm-cart-image">

                    <img
                        src="${escapeCartHTML(item.image)}"
                        alt="${escapeCartHTML(item.name)}">

                </a>


                <!-- Product Details -->

                <div class="cart-details">

                    <span class="sm-cart-brand">

                        ${escapeCartHTML(item.brand || "")}

                    </span>

                    <a href="product-details.html?id=${encodeURIComponent(item.id)}"
                       class="sm-cart-product-link">

                        <h3>

                            ${escapeCartHTML(item.name)}

                        </h3>

                    </a>


                    <!-- Product Price -->

                    <p class="sm-cart-unit-price">

                        ₹${price.toLocaleString("en-IN")}

                    </p>


                    <!-- Cart Actions -->

                    <div class="sm-cart-actions">


                        <!-- Quantity Controls -->

                        <div class="quantity-buttons">

                            <button type="button"
                                    data-id="${escapeCartHTML(item.id)}"
                                    data-cart-action="decrease"
                                    aria-label="Decrease quantity">

                                −

                            </button>

                            <span>${quantity}</span>

                            <button type="button"
                                    data-id="${escapeCartHTML(item.id)}"
                                    data-cart-action="increase"
                                    aria-label="Increase quantity">

                                +

                            </button>

                        </div>


                        <!-- Remove Product -->

                        <button type="button"
                                class="remove-btn"
                                data-id="${escapeCartHTML(item.id)}"
                                data-cart-action="remove">

                            Remove

                        </button>

                    </div>

                </div>


                <!-- Item Subtotal -->

                <div class="sm-cart-item-total">

                    <span>Subtotal</span>

                    <strong>

                        ₹${itemTotal.toLocaleString("en-IN")}

                    </strong>

                </div>

            </div>

        `;

    }).join("");

}


// Increase or Decrease Quantity

function changeQuantity(id, change) {

    let cart = getCart();

    const product = cart.find(
        item => String(item.id) === String(id)
    );

    if (!product) return;

    product.quantity =
        (Number(product.quantity) || 1) + change;

    if (product.quantity <= 0) {

        cart = cart.filter(
            item => String(item.id) !== String(id)
        );

    }

    saveSmartMobCart(cart);

}


// Remove Product

function removeProduct(id) {

    let cart = getCart();

    cart = cart.filter(
        item => String(item.id) !== String(id)
    );

    saveSmartMobCart(cart);

}


// Cart Button Events

document.getElementById("cart-items")
    .addEventListener("click", function (event) {

        const button =
            event.target.closest("[data-cart-action]");

        if (!button) return;

        const id = button.dataset.id;

        const action = button.dataset.cartAction;

        if (action === "increase") {

            changeQuantity(id, 1);

        }

        if (action === "decrease") {

            changeQuantity(id, -1);

        }

        if (action === "remove") {

            removeProduct(id);

        }

    });


// Refresh Cart After Changes

window.addEventListener(
    "smartmob-cart-updated",
    displayCart
);

window.addEventListener(
    "storage",
    displayCart
);

window.addEventListener(
    "pageshow",
    displayCart
);


// Initial Display

displayCart();