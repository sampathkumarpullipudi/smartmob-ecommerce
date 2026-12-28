
// STEP 7: DISPLAY WISHLIST PRODUCTS

// Get wishlist data
function getWishlist() {
    return getSmartMobWishlist();
}

// Display wishlist products
function displayWishlist() {

    const wishlistItems =
        document.getElementById("wishlist-items");

    const wishlistCount =
        document.getElementById("wishlist-count");

    if (!wishlistItems) return;

    const wishlist = getWishlist();

    if (wishlistCount) {
        wishlistCount.textContent =
            `${wishlist.length} saved ${wishlist.length === 1
                ? "product"
                : "products"}`;
    }

    const escapeHTML = value => String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    // Empty Wishlist

    if (wishlist.length === 0) {

        wishlistItems.innerHTML = `
            <div class="sm-wishlist-empty">

                <div class="sm-wishlist-empty-icon">
                    ♡
                </div>

                <h2>Your wishlist is empty</h2>

                <p>
                    Save your favourite products and
                    find them here whenever you want.
                </p>

                <a href="products.html"
                   class="sm-wishlist-browse">

                    Browse Products →

                </a>

            </div>
        `;

        return;
    }

    // Display Wishlist Products

    wishlistItems.innerHTML = wishlist.map(mobile => `

        <div class="wishlist-card sm-wishlist-card"
             data-id="${Number(mobile.id)}">

            <button
                class="wishlist-heart-icon"
                type="button"
                onclick="removeWishlist(${Number(mobile.id)}, this)"
                aria-label="Remove from wishlist"
                title="Remove from wishlist">

                ♥

            </button>

            <a href="product-details.html?id=${encodeURIComponent(mobile.id)}"
               class="product-details-link">

                <div class="sm-wishlist-image">

                    <img src="${escapeHTML(mobile.image)}"
                         alt="${escapeHTML(mobile.name)}">

                </div>

                <span class="sm-wishlist-brand">
                    ${escapeHTML(mobile.brand)}
                </span>

                <h3>${escapeHTML(mobile.name)}</h3>

            </a>

            <p class="sm-wishlist-price">
                ₹${Number(mobile.price).toLocaleString("en-IN")}
            </p>

            <button
                class="sm-wishlist-cart"
                type="button"
                onclick="addWishlistToCart(${Number(mobile.id)})">

                Add to Cart

            </button>

        </div>

    `).join("");
}


// Remove product from wishlist
function removeWishlist(id, button) {

    if (button) {
        button.classList.add("heart-pop");
        button.disabled = true;
    }

    setTimeout(() => {

        let wishlist = getWishlist();

        wishlist = wishlist.filter(
            mobile => Number(mobile.id) !== Number(id)
        );

        saveSmartMobWishlist(wishlist);

        displayWishlist();

    }, 450);
}

// Add wishlist product to account-specific cart

// Add wishlist product to cart with fly-to-cart animation
function addWishlistToCart(id) {

    const wishlist = getWishlist();

    const product = wishlist.find(
        mobile => Number(mobile.id) === Number(id)
    );

    if (!product) return;

    let cart = getSmartMobCart();

    const existingProduct = cart.find(
        item => Number(item.id) === Number(id)
    );

    if (existingProduct) {
        existingProduct.quantity =
            (Number(existingProduct.quantity) || 1) + 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    // Save to the correct user's cart
    saveSmartMobCart(cart);

    // Update the floating cart icon and item count
    updateMiniCartIcon();

    // Animate the clicked Wishlist product image into the cart
const wishlistCard = document.querySelector(
    `.wishlist-card[data-id="${id}"]`
);

const productImage = wishlistCard?.querySelector(
    ".product-details-link img"
);

if (typeof animateProductToCart === "function") {
    animateProductToCart(product.image, productImage);
}

}


// Initial display
displayWishlist();
