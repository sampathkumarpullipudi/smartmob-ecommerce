
// ==========================================
// SMARTMOB - MAIN JAVASCRIPT
// STEP 4: MOBILE PRODUCT DETAILS
// ==========================================


const defaultMobiles = [
    {
        id: 1,
        name: "iPhone 17",
        brand: "Apple",
        price: 79999,
        oldPrice: 89999,
        discount: "11%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxBSZ2w_sigLkNTbrYzLFcYloZd-Q4oKl40bXj_1eMcg&s=10"
    },
    {
        id: 2,
        name: "Samsung Galaxy S25 Ultra",
        brand: "Samsung",
        price: 74999,
        oldPrice: 84999,
        discount: "12%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsoz1DrG9DQdYzP98F8nGGr1eEYyHswLOCaaRTkI4vVA&s=10"
    },
    {
        id: 3,
        name: "OnePlus 13",
        brand: "OnePlus",
        price: 88800,
        oldPrice: 130000,
        discount: "13%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXaKRkFc1ufPQrFHm-dFwJ6MVetMpbs63mmiHw3BLKng&s=10"
    },
    {
        id: 4,
        name: "Redmi Note 14 Pro",
        brand: "Redmi",
        price: 24999,
        oldPrice: 29999,
        discount: "17%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ57icbvOdXAEmcWIZaSJAOKb9-iaa35H0mmSIiG_zaIQ&s=10"
    },
    {
        id: 5,
        name: "Google Pixel 9",
        brand: "Google",
        category: "Mobiles",
        price: 59999,
        oldPrice: 69999,
        discount: "14%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR32KB_9P87c3FTpIgKoV8kWxRjxd4k3Gj-loo9ptyDg&s=10"
    },
    {
        id: 6,
        name: "Samsung Galaxy Z Flip",
        brand: "Samsung",
        category: "Mobiles",
        price: 89999,
        oldPrice: 99999,
        discount: "10%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuIH_dAIrKFZYR392X_Oqub2GvqFyhCpqSNd5yAE-PbA&s=10"
    },
    {
        id: 7,
        name: "Vivo V40 Pro",
        brand: "Vivo",
        category: "Mobiles",
        price: 39999,
        oldPrice: 44999,
        discount: "11%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgqOF5bVRYnc5LG1kpCFBv6_aVlKtyMqZZTvQR3HiZXQ&s=10"
    },
    {
        id: 8,
        name: "Realme X7 Max 5G",
        brand: "Realme",
        category: "Mobiles",
        price: 21999,
        oldPrice: 34999,
        discount: "14%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR52UoYn5r8ayR7KY1gU8rcr3BBxwZFREkN342csZh9EA&s=10"
    },
    {
        id: 9,
        name: "Realme Buds Air 6",
        brand: "Realme",
        category: "Earbuds",
        price: 2999,
        oldPrice: 3999,
        discount: "25%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9qF4Wcg5ejkMS-o7wNfcVUVFefxqFMPQwwQKycQIkrw&s=10"
    },
    {
        id: 10,
        name: "OnePlus Buds 3",
        brand: "OnePlus",
        category: "Earbuds",
        price: 5499,
        oldPrice: 6499,
        discount: "15%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRecSDxJ-v90H8h-CYG-WpzvX6z71em80hEmpsvfovY8w&s"
    },
    {
        id: 11,
        name: "boAt Airdopes 141",
        brand: "boAt",
        category: "Earbuds",
        price: 999,
        oldPrice: 1999,
        discount: "35%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr-0f8vsgQ8dIl_Iuqw6ApV9yHpFj8jUDcH0CtK6qLLg&s"
    },
    {
        id: 12,
        name: "Samsung Galaxy Watch 8",
        brand: "Samsung",
        category: "Smartwatches",
        price: 27999,
        oldPrice: 33999,
        discount: "17%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEA_-fQa8BlqTytsQZ9rbB4RXyKOI83tx1xuNlU6x1SA&s=10"
    },
    {
        id: 13,
        name: "Noise ColorFit Pro",
        brand: "Noise",
        category: "Smartwatches",
        price: 2499,
        oldPrice: 3499,
        discount: "29%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsXYtuIHeZW7gRs61A0e8khJhRtUVExUAOuWMzjTp6_w&s=10"
    },
    {
        id: 14,
        name: "boAt Storm Smartwatch",
        brand: "boAt",
        category: "Smartwatches",
        price: 1999,
        oldPrice: 2999,
        discount: "33%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaA2zjpbOcErkCI59Is_fRaKl4hmQD9oyS_fiMBBhTWw&s=10"
    },
    {
        id: 15,
        name: "Redmi Power Bank 4i",
        brand: "Redmi",
        category: "Power Banks",
        price: 2499,
        oldPrice: 2999,
        discount: "17%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHhMA6Y-ZjqXkBIdWDjgNf-rRcO95l6e8J2ZF2DA1_CA&s=10"
    },
    {
        id: 16,
        name: "Realme SuperDart Type-C ",
        brand: "Reamlme",
        category: "Chargers",
        price: 599,
        oldPrice: 799,
        discount: "25%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUnMV-tllSs5kxij1kduBJ7XKbbCz_uxnzT0gPcFhnAg&s=10"
    },
    {
        id: 17,
        name: "Apple AirPods MAX 2",
        brand: "Apple",
        category: "Headphones",
        price: 74999,
        oldPrice: 84999,
        discount: "17%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdbGLBOPjA9wzTCV3j9ev1SqbnQrZ3IBg-Qv4fgx59Bw&s=100"
    },
    {
        id: 18,
        name: "JBL Go 4",
        brand: "JBL",
        category: "Speakers",
        price: 3499,
        oldPrice: 4499,
        discount: "22%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZMrWJPjP9rJgePO7qukHEhA0B-9rwWWdwNOT1vR-zJg&s=10"
    },
    {
        id: 19,
        name: "Realme Buds T310",
        brand: "Realme",
        category: "Earbuds",
        price: 1799,
        oldPrice: 2499,
        discount: "28%",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXouCZMsn6TtD7UCVbzI_539XOw014mP7coT0feFWKzQ&s=10"
    }
];



// ==========================================
// LOAD PRODUCTS FROM LOCALSTORAGE
// ==========================================


let mobiles = [];

try {
    const savedMobiles = JSON.parse(localStorage.getItem("mobiles"));

    if (Array.isArray(savedMobiles)) {

        mobiles = [...savedMobiles];

        // Add new default products that are not already saved
        defaultMobiles.forEach(defaultProduct => {
    const existingIndex = mobiles.findIndex(
        mobile => Number(mobile.id) === Number(defaultProduct.id)
    );

    if (existingIndex === -1) {
        mobiles.push(defaultProduct);
    } else if (Number(defaultProduct.id) === 17) {
        mobiles[existingIndex] = {
            ...mobiles[existingIndex],
            ...defaultProduct
        };
    }
});

    } else {

        mobiles = [...defaultMobiles];

    }

    localStorage.setItem("mobiles", JSON.stringify(mobiles));

} catch (error) {

    mobiles = [...defaultMobiles];

    localStorage.setItem("mobiles", JSON.stringify(mobiles));

}


// ==========================================
// STEP 5: GET HTML ELEMENTS
// ==========================================

const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search");
const brandFilter = document.getElementById("brand-filter");
const sortPrice = document.getElementById("sort-price");
const categoryFilter = document.getElementById("category-filter");
const minPriceInput = document.getElementById("min-price");
const maxPriceInput = document.getElementById("max-price");
// Customer rating filter
const ratingFilter = document.getElementById("rating-filter");
// SMARTMOB - LOAD ALL BRANDS AUTOMATICALLY
if (brandFilter) {
    const brands = [
        ...new Set(
            mobiles
                .map(mobile => (mobile.brand || "").trim())
                .filter(brand => brand !== "")
        )
    ].sort((a, b) => a.localeCompare(b));

    brandFilter.innerHTML = '<option value="all">All Brands</option>';

    brands.forEach(brand => {
        const option = document.createElement("option");
        option.value = brand;
        option.textContent = brand;
        brandFilter.appendChild(option);
    });
}

/* ==========================================
   SMARTMOB - PREMIUM PRODUCT CARDS
========================================== */

function displayProducts(products) {

    if (!productList) return;


    // No Products Found

    if (products.length === 0) {

        productList.innerHTML = `
            <div class="no-products-message">

                <div class="no-products-icon">
                    🛍️
                </div>

                <h3>No Products Found!</h3>

                <p>
                    Try changing your search or filters.
                </p>

            </div>
        `;

        return;

    }


    // Protect Product Text and Attributes

    function escapeHTML(value) {

        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

    }


    // Get Existing Wishlist

    const wishlist = getSmartMobWishlist();


    // Generate Product Cards

    productList.innerHTML = products.map(mobile => {

        const price = Number(mobile.price) || 0;

        const oldPrice = Number(mobile.oldPrice) || 0;

        const discount = oldPrice > price
            ? Math.round(
                ((oldPrice - price) / oldPrice) * 100
            )
            : 0;


        // Check Wishlist Status

        const isWishlisted = wishlist.some(
            item => Number(item.id) === Number(mobile.id)
        );


        // Get Actual Customer Reviews

        let reviews = [];

        try {

            reviews = JSON.parse(
                localStorage.getItem(
                    "reviews_" + mobile.id
                )
            ) || [];

        } catch (error) {

            reviews = [];

        }

        if (!Array.isArray(reviews)) {

            reviews = [];

        }

        const ratings = reviews
            .map(review => Number(review.rating))
            .filter(rating =>
                Number.isFinite(rating) &&
                rating >= 1 &&
                rating <= 5
            );

        const averageRating = ratings.length
            ? (
                ratings.reduce(
                    (sum, rating) => sum + rating,
                    0
                ) / ratings.length
            ).toFixed(1)
            : null;


        return `

            <div class="product-card sm-product-card">


                <!-- Discount Badge -->

                ${discount > 0 ? `

                    <span class="sm-card-discount">

                        ${discount}% OFF

                    </span>

                ` : ""}


                <!-- Wishlist Button -->

                <button
                    type="button"
                    class="wishlist-btn wishlist-icon
                    ${isWishlisted ? "active" : ""}"

                    data-id="${escapeHTML(mobile.id)}"

                    aria-label="Toggle wishlist for
                    ${escapeHTML(mobile.name)}"

                    aria-pressed="${isWishlisted}">

                    ${isWishlisted ? "♥" : "♡"}

                </button>


                <!-- Product Details Link -->

                <a href="product-details.html?id=${encodeURIComponent(mobile.id)}"
                   class="product-details-link">


                    <!-- Product Image -->

                    <div class="sm-card-image">

                        <img
                            src="${escapeHTML(mobile.image)}"
                            alt="${escapeHTML(mobile.name)}"
                            loading="lazy">

                    </div>


                    <!-- Brand Name -->

                    <span class="sm-card-brand">

                        ${escapeHTML(mobile.brand || "")}

                    </span>


                    <!-- Product Name -->

                    <h3>

                        ${escapeHTML(mobile.name)}

                    </h3>

                </a>


                <!-- Customer Rating -->

                <div class="sm-card-rating">

                    ${averageRating !== null ? `

                        <span class="sm-rating-star">
                            ★
                        </span>

                        <span class="sm-rating-value">
                            ${averageRating}
                        </span>

                        <span class="sm-review-count">
                            (${ratings.length})
                        </span>

                    ` : `

                        <span class="sm-review-count">

                            No reviews yet

                        </span>

                    `}

                </div>


                <!-- Product Prices -->

                <div class="sm-card-prices">

                    <p class="price">

                        ₹${price.toLocaleString("en-IN")}

                    </p>

                    ${oldPrice > price ? `

                        <p class="old-price">

                            ₹${oldPrice.toLocaleString("en-IN")}

                        </p>

                    ` : ""}

                </div>


                <!-- Add to Cart Button -->

                <button type="button"
                        class="add-cart"
                        data-id="${escapeHTML(mobile.id)}">

                    <svg viewBox="0 0 24 24"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.8"
                         stroke-linecap="round"
                         stroke-linejoin="round"
                         aria-hidden="true">

                        <path d="M2 3h3l3 13h12l2-10H6"/>

                        <circle cx="9" cy="21" r="1"/>

                        <circle cx="19" cy="21" r="1"/>

                    </svg>

                    <span>Add to Cart</span>

                </button>

            </div>

        `;

    }).join("");

}


// ==========================================
// STEP 5: SEARCH, FILTER AND SORT
// ==========================================
// ==========================================
// SEARCH, FILTER AND SORT
// ==========================================


function filterProducts() {
    let filtered = [...mobiles];

    // SEARCH
    const searchValue = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    filtered = filtered.filter(mobile =>
        (mobile.name || "").toLowerCase().includes(searchValue) ||
        (mobile.brand || "").toLowerCase().includes(searchValue) ||
        (mobile.category || "Mobiles").toLowerCase().includes(searchValue)
    );

    // BRAND FILTER
    if (brandFilter && brandFilter.value !== "all") {
        filtered = filtered.filter(mobile =>
            mobile.brand === brandFilter.value
        );
    }

    // CATEGORY FILTER
    if (categoryFilter && categoryFilter.value !== "all") {
        filtered = filtered.filter(mobile =>
            (mobile.category || "Mobiles") === categoryFilter.value
        );
    }

    // MINIMUM PRICE
    if (minPriceInput && minPriceInput.value !== "") {
        const minPrice = Number(minPriceInput.value);

        filtered = filtered.filter(mobile =>
            mobile.price >= minPrice
        );
    }

    // MAXIMUM PRICE
    if (maxPriceInput && maxPriceInput.value !== "") {
        const maxPrice = Number(maxPriceInput.value);

        filtered = filtered.filter(mobile =>
            mobile.price <= maxPrice
        );
    }

    // CUSTOMER RATING
    if (ratingFilter && ratingFilter.value !== "all") {
        const selectedRating = Number(ratingFilter.value);

        filtered = filtered.filter(mobile => {
            let reviews = [];

            try {
                reviews = JSON.parse(
                    localStorage.getItem("reviews_" + mobile.id)
                ) || [];
            } catch (error) {
                reviews = [];
            }

            if (!Array.isArray(reviews) || reviews.length === 0) {
                return false;
            }

            const ratings = reviews
                .map(review => Number(review.rating))
                .filter(rating =>
                    Number.isFinite(rating) &&
                    rating >= 1 &&
                    rating <= 5
                );

            if (ratings.length === 0) return false;

            const averageRating =
                ratings.reduce((sum, rating) => sum + rating, 0) /
                ratings.length;

            return averageRating >= selectedRating;
        });
    }

    // PRICE SORTING
    if (sortPrice && sortPrice.value === "low-high") {
        filtered.sort((a, b) => a.price - b.price);

    } else if (sortPrice && sortPrice.value === "high-low") {
        filtered.sort((a, b) => b.price - a.price);
    }

    // DISPLAY FILTERED PRODUCTS
    displayProducts(filtered);
}



// ==========================================
// FILTER EVENT LISTENERS
// ==========================================

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}
// CLEAR SEARCH TEXT BUTTON

const clearSearchInput = document.getElementById("clear-search-input");

if (searchInput && clearSearchInput) {

    searchInput.addEventListener("input", function () {
        clearSearchInput.style.display =
            searchInput.value.trim() !== "" ? "block" : "none";
    });

    clearSearchInput.addEventListener("click", function () {
        searchInput.value = "";
        clearSearchInput.style.display = "none";
        filterProducts();
        searchInput.focus();
    });

}

if (brandFilter) {
    brandFilter.addEventListener("change", filterProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
}

if (sortPrice) {
    sortPrice.addEventListener("change", filterProducts);
}

if (minPriceInput) {
    minPriceInput.addEventListener("input", filterProducts);
}

if (maxPriceInput) {
    maxPriceInput.addEventListener("input", filterProducts);
}

if (ratingFilter) {
    ratingFilter.addEventListener("change", filterProducts);
}


// CLEAR ALL SEARCH AND FILTER OPTIONS
const clearSearchButton = document.getElementById("clear-search");
const clearFiltersButton = document.getElementById("clear-filters");

function resetAllFilters() {
    if (searchInput) searchInput.value = "";

    if (brandFilter) brandFilter.value = "all";
    if (categoryFilter) categoryFilter.value = "all";
    if (sortPrice) sortPrice.value = "default";

    if (minPriceInput) minPriceInput.value = "";
    if (maxPriceInput) maxPriceInput.value = "";

    if (ratingFilter) ratingFilter.value = "all";

    // Update the visible custom dropdown labels
    [brandFilter, categoryFilter, sortPrice, ratingFilter]
        .forEach(select => {
            if (select) {
                select.dispatchEvent(
                    new Event("change", { bubbles: true })
                );
            }
        });

    const clearSearchInput =
        document.getElementById("clear-search-input");

    if (clearSearchInput) {
        clearSearchInput.style.display = "none";
    }

    filterProducts();
}

if (clearSearchButton) {
    clearSearchButton.addEventListener("click", resetAllFilters);
}

if (clearFiltersButton) {
    clearFiltersButton.addEventListener("click", resetAllFilters);
}



// ==========================================
// CLEAR FILTERS
// ==========================================

const clearFilters = document.getElementById("clear-filters");

if (clearFilters) {
    clearFilters.addEventListener("click", function() {
        if (searchInput) searchInput.value = "";
        if (brandFilter) brandFilter.value = "all";
        if (sortPrice) sortPrice.value = "default";
        if (minPriceInput) minPriceInput.value = "";
        if (maxPriceInput) maxPriceInput.value = "";
        if (ratingFilter) ratingFilter.value = "all";
        

        filterProducts();
    });
}


// ==========================================
// DISPLAY PRODUCTS WHEN PAGE LOADS
// ==========================================

displayProducts(mobiles);


// ==========================================
// STEP 6: ADD TO CART
// ==========================================


 // ==========================================
 // FLOATING CART ICON
 // ==========================================

function updateFloatingCart() {

    let cart = getSmartMobCart();

    let totalItems = cart.reduce(
        (total, item) => total + Number(item.quantity || 1),
        0
    );

    let floatingCart = document.getElementById("floating-cart");

    if (totalItems === 0) {
        if (floatingCart) floatingCart.remove();
        return;
    }

    if (!floatingCart) {
        floatingCart = document.createElement("a");
        floatingCart.id = "floating-cart";
        floatingCart.href = "cart.html";
        floatingCart.className = "floating-cart";

        floatingCart.innerHTML = `
            <span class="floating-cart-icon">
    <svg width="32" height="32"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.8"
         stroke-linecap="round"
         stroke-linejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
</span>
<span class="floating-cart-label">Cart</span>
            <span class="floating-cart-count">0</span>
        `;

        document.body.appendChild(floatingCart);
    }

    floatingCart.querySelector(".floating-cart-count").textContent = totalItems;
}


// ==========================================
// STEP 6: ADD TO CART
// ==========================================

if (productList) {

    productList.addEventListener("click", function(event) {

        const button = event.target.closest(".add-cart");

        if (!button) return;

        const productId = Number(button.dataset.id);

        const selectedProduct = mobiles.find(
            mobile => mobile.id === productId
        );

        if (!selectedProduct) return;

        let cart = getSmartMobCart();

        const existingProduct = cart.find(
            item => item.id === productId
        );

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                ...selectedProduct,
                quantity: 1
            });
        }

        saveSmartMobCart(cart);
        // Animate product image flying to cart
const productImage = button.closest(".product-card")
    ?.querySelector(".product-details-link img");

animateProductToCart(selectedProduct.image, productImage);

        // Immediately update floating cart
        updateFloatingCart();

        

    });

}


// Show cart icon when page loads
updateFloatingCart();

// Update if cart changes in another browser tab
window.addEventListener("storage", updateFloatingCart);


// ==========================================
// FLOATING CART ICON
// ==========================================

function updateFloatingCart() {

    let cart = getSmartMobCart();

    let totalItems = cart.reduce(
        (total, item) => total + Number(item.quantity || 1),
        0
    );

    let floatingCart = document.getElementById("floating-cart");

    if (totalItems === 0) {

        if (floatingCart) {
            floatingCart.remove();
        }

        return;
    }

    if (!floatingCart) {

        floatingCart = document.createElement("a");

        floatingCart.id = "floating-cart";
        floatingCart.href = "cart.html";
        floatingCart.className = "floating-cart";

        floatingCart.innerHTML = `
            <span class="floating-cart-icon">
    <svg width="32" height="32"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.8"
         stroke-linecap="round"
         stroke-linejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
</span>
<span class="floating-cart-label">Cart</span>
            <span class="floating-cart-count">0</span>
        `;

        document.body.appendChild(floatingCart);
    }

    floatingCart.querySelector(".floating-cart-count").textContent =
        totalItems;
}

// Show cart icon when page loads
updateFloatingCart();

// Update cart icon when cart changes in another tab
window.addEventListener("storage", updateFloatingCart);



// ==========================================
// STEP 7: WISHLIST FUNCTIONALITY
// ==========================================

if (productList) {

    productList.addEventListener("click", function(event) {

        const button = event.target.closest(".wishlist-btn");

        if (!button) return;

        const productId = Number(button.dataset.id);

        const selectedProduct = mobiles.find(
            mobile => mobile.id === productId
        );

        if (!selectedProduct) return;

        let wishlist = getSmartMobWishlist();

        const existingProduct = wishlist.find(
            item => item.id === productId
        );


        if (existingProduct) {

    // Remove from wishlist
    wishlist = wishlist.filter(
        item => item.id !== productId
    );

    button.innerHTML = "♡";
    button.classList.remove("active");

} else {

    // Add to wishlist
    wishlist.push(selectedProduct);

    button.innerHTML = "♥";
    button.classList.add("active");

}
button.setAttribute(
    "aria-pressed",
    String(button.classList.contains("active"))
);

// Play heart animation
button.classList.remove("heart-pop");
void button.offsetWidth;
button.classList.add("heart-pop");


        // Save wishlist

        saveSmartMobWishlist(wishlist);
        updateFloatingCart();

    });

}
// ==================================
// STEP 23: USER NAVIGATION
// ==================================

// ==================================
// STEP 23: USER NAVIGATION
// ==================================

const userNav = document.getElementById("user-nav");
const welcomeUser = document.getElementById("welcome-user");

const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);

if (loggedInUser) {

    // Display welcome message inside Hero section
    if (welcomeUser) {
        welcomeUser.textContent =
            "Welcome, " + loggedInUser.name;
    }

    // Display profile and logout in navigation
    if (userNav) {
        userNav.innerHTML = `
            <a href="profile.html">My Profile</a>
            <a href="#" id="nav-logout">Logout</a>
        `;

        document.getElementById("nav-logout")
            .addEventListener("click", function(event) {

                event.preventDefault();

                localStorage.removeItem("loggedInUser");

                window.location.href = "index.html";
            });
    }

} else {

    if (welcomeUser) {
        welcomeUser.textContent = "";
    }

    if (userNav) {
        userNav.innerHTML = `
            <a href="login.html">Login</a>
        `;
    }
}
// Homepage product scroll-reveal animation
document.addEventListener("DOMContentLoaded", () => {
    const productCards = document.querySelectorAll(".product-card");

    if (!("IntersectionObserver" in window)) {
        productCards.forEach(card => card.classList.add("show-card"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-card");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    productCards.forEach(card => {
        card.classList.add("reveal-card");
        observer.observe(card);
    });
});

/* ==========================================
   SMARTMOB CUSTOM DOWNWARD DROPDOWNS
========================================== */

(function () {
    const dropdownIds = [
        "brand-filter",
        "category-filter",
        "sort-price"
    ];

    const wrappers = [];

    const style = document.createElement("style");

    
style.textContent = `
    .smartmob-dropdown {
        position: relative;
        display: inline-block;
        vertical-align: middle;
        z-index: 20;
    }

    .smartmob-dropdown-trigger {
        width: 100%;
        min-height: 60px;
        padding: 0 18px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        background: white;
        color: #172554;
        border: 1px solid #d9e2f0;
        border-radius: 14px;
        font: inherit;
        font-size: 16px;
        cursor: pointer;
        transition: .25s ease;
    }

    .smartmob-dropdown-trigger:hover,
    .smartmob-dropdown.open .smartmob-dropdown-trigger {
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37,99,235,.12);
    }

    .smartmob-dropdown-arrow {
        width: 9px;
        height: 9px;
        border-right: 2px solid currentColor;
        border-bottom: 2px solid currentColor;
        transform: rotate(45deg);
        transition: .2s ease;
    }

    .smartmob-dropdown.open .smartmob-dropdown-arrow {
        transform: rotate(225deg);
    }

    .smartmob-dropdown-menu {
        display: none;
        position: absolute;
        top: calc(100% + 8px);
        left: 0;
        width: 100%;
        max-height: 260px;
        overflow-y: auto;
        padding: 6px;
        margin: 0;
        list-style: none;
        box-sizing: border-box;
        background: white;
        border: 1px solid #dbe3ef;
        border-radius: 12px;
        box-shadow: 0 12px 28px rgba(0,0,0,.18);
        z-index: 99999;
    }

    .smartmob-dropdown.open .smartmob-dropdown-menu {
        display: block;
        animation: dropdownSlideDown .2s ease;
    }

    @keyframes dropdownSlideDown {
        from {
            opacity: 0;
            transform: translateY(-8px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .smartmob-dropdown-option {
        width: 100%;
        display: block;
        padding: 11px 12px;
        border: none;
        border-radius: 7px;
        background: white;
        color: #172554;
        text-align: left;
        font: inherit;
        cursor: pointer;
    }

    .smartmob-dropdown-option:hover,
    .smartmob-dropdown-option.selected {
        background: #eaf1ff;
        color: #1d4ed8;
    }

    .smartmob-original-select {
        display: none !important;
    }

    /* DARK MODE */
    html[data-theme="dark"] .smartmob-dropdown-trigger {
        background: #1f2937 !important;
        color: #f9fafb !important;
        border-color: #4b5563 !important;
    }

    html[data-theme="dark"] .smartmob-dropdown-menu {
        background: #1f2937 !important;
        border-color: #4b5563 !important;
    }

    html[data-theme="dark"] .smartmob-dropdown-option {
        background: #1f2937 !important;
        color: #f9fafb !important;
    }

    html[data-theme="dark"] .smartmob-dropdown-option:hover,
    html[data-theme="dark"] .smartmob-dropdown-option.selected {
        background: #374151 !important;
        color: #60a5fa !important;
    }
        /* DARK MODE - DROPDOWN SCROLLBAR */

html[data-theme="dark"] .smartmob-dropdown-menu {
    scrollbar-width: thin;
    scrollbar-color: #64748b #1f2937;
}

html[data-theme="dark"] .smartmob-dropdown-menu::-webkit-scrollbar {
    width: 9px;
}

html[data-theme="dark"] .smartmob-dropdown-menu::-webkit-scrollbar-track {
    background: #1f2937;
    border-radius: 10px;
}

html[data-theme="dark"] .smartmob-dropdown-menu::-webkit-scrollbar-thumb {
    background: #64748b;
    border-radius: 10px;
}

html[data-theme="dark"] .smartmob-dropdown-menu::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
}
`;


    document.head.appendChild(style);

    function closeDropdowns(except) {
        wrappers.forEach(wrapper => {
            if (wrapper !== except) {
                wrapper.classList.remove("open");
            }
        });
    }

    dropdownIds.forEach(id => {
        const select = document.getElementById(id);

        if (!select) return;

        const wrapper = document.createElement("div");
        wrapper.className = "smartmob-dropdown";

        const originalWidth =
            select.getBoundingClientRect().width;

        wrapper.style.width =
            originalWidth + "px";

        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "smartmob-dropdown-trigger";

        const label = document.createElement("span");

        const arrow = document.createElement("span");
        arrow.className = "smartmob-dropdown-arrow";

        trigger.append(label, arrow);

        const menu = document.createElement("div");
        menu.className = "smartmob-dropdown-menu";

        function updateMenu() {
            label.textContent =
                select.options[select.selectedIndex].text;

            menu.innerHTML = "";

            Array.from(select.options).forEach((option, index) => {
                const button = document.createElement("button");

                button.type = "button";
                button.className = "smartmob-dropdown-option";
                button.textContent = option.text;
                
                if (index === select.selectedIndex) {
                    button.classList.add("selected");
                }

                button.addEventListener("click", () => {
                    select.selectedIndex = index;

                    // Keep existing filtering and sorting working
                    select.dispatchEvent(
                        new Event("change", { bubbles: true })
                    );

                    updateMenu();
                    wrapper.classList.remove("open");
                });

                menu.appendChild(button);
            });
        }

        trigger.addEventListener("click", () => {
            const shouldOpen =
                !wrapper.classList.contains("open");

            closeDropdowns(wrapper);

            wrapper.classList.toggle("open", shouldOpen);
        });

        select.addEventListener("change", updateMenu);

        select.parentNode.insertBefore(wrapper, select);

        wrapper.appendChild(trigger);
        wrapper.appendChild(menu);
        wrapper.appendChild(select);

        select.classList.add("smartmob-original-select");

        updateMenu();

        wrappers.push(wrapper);
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".smartmob-dropdown")) {
            closeDropdowns();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeDropdowns();
        }
    });

})();

/* ==========================================
   SMARTMOB - PREMIUM HEADER FUNCTIONALITY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const headerSearchForm =
        document.getElementById("header-search-form");

    const headerSearchInput =
        document.getElementById("header-search-input");

    const existingSearchInput =
        document.getElementById("search");

    const headerCartCount =
        document.getElementById("header-cart-count");

    const headerCartLink =
        document.getElementById("header-cart-link");


    // HEADER SEARCH FUNCTIONALITY

    if (
        headerSearchForm &&
        headerSearchInput &&
        existingSearchInput
    ) {

        headerSearchForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                existingSearchInput.value =
                    headerSearchInput.value.trim();

                existingSearchInput.dispatchEvent(
                    new Event("input", {
                        bubbles: true
                    })
                );

                const productsSection =
                    document.querySelector(".products");

                if (productsSection) {

                    const reduceMotion =
                        window.matchMedia(
                            "(prefers-reduced-motion: reduce)"
                        ).matches;

                    productsSection.scrollIntoView({
                        behavior: reduceMotion
                            ? "auto"
                            : "smooth",
                        block: "start"
                    });

                }

            }
        );

        // Synchronize the existing search with header search

        existingSearchInput.addEventListener(
            "input",
            function () {

                headerSearchInput.value =
                    existingSearchInput.value;

            }
        );

        const clearSearchButton =
            document.getElementById("clear-search-input");

        if (clearSearchButton) {

            clearSearchButton.addEventListener(
                "click",
                function () {

                    headerSearchInput.value = "";

                }
            );

        }

    }


    // UPDATE HEADER CART COUNT

    function updateHeaderCartCount() {

        if (!headerCartCount) return;

        if (typeof getSmartMobCart !== "function") return;

        const cart = getSmartMobCart();

        const totalItems = cart.reduce(
            (total, item) =>
                total + (Number(item.quantity) || 1),
            0
        );

        headerCartCount.textContent = totalItems;

        if (headerCartLink) {

            headerCartLink.setAttribute(
                "aria-label",
                "Shopping cart, " + totalItems + " items"
            );

        }

    }

    updateHeaderCartCount();

    window.addEventListener(
        "smartmob-cart-updated",
        updateHeaderCartCount
    );

    window.addEventListener(
        "storage",
        updateHeaderCartCount
    );

    window.addEventListener(
        "pageshow",
        updateHeaderCartCount
    );


    // DISPLAY LOGIN OR LOGOUT

    const loginLink =
        document.getElementById("header-login");

    const logoutLink =
        document.getElementById("dropdown-logout");

    let headerUser = null;

    try {

        headerUser = JSON.parse(
            localStorage.getItem("loggedInUser")
        );

    } catch (error) {

        headerUser = null;

    }

    if (loginLink) {
        loginLink.hidden = Boolean(headerUser);
    }

    if (logoutLink && loginLink) {
        logoutLink.hidden = !headerUser;
    }

});

/* ==========================================
   SMARTMOB - PREMIUM FILTER FUNCTIONALITY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const filterPanel =
        document.getElementById("home-filter-panel");

    const filterToggle =
        document.getElementById("home-filter-toggle");

    const filterToggleText =
        document.getElementById("filter-toggle-text");

    const productCount =
        document.getElementById("home-product-count");

    const productContainer =
        document.getElementById("product-list");

    const headerSearch =
        document.getElementById("header-search-input");

    const hiddenSearch =
        document.getElementById("search");

    const clearFilters =
        document.getElementById("clear-search");


    // Run only on the homepage

    if (!filterPanel || !filterToggle) return;


    // ENABLE MOBILE FILTER PANEL

    document.body.classList.add("sm-filters-ready");

    filterToggle.addEventListener("click", function () {

        const isOpen =
            filterPanel.classList.toggle("sm-filters-open");

        filterToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        if (filterToggleText) {

            filterToggleText.textContent =
                isOpen ? "Hide Filters" : "Show Filters";

        }

    });


    // LIVE PRODUCT SEARCH

    if (headerSearch && hiddenSearch) {

        headerSearch.addEventListener("input", function () {

            hiddenSearch.value = headerSearch.value;

            hiddenSearch.dispatchEvent(
                new Event("input", {
                    bubbles: true
                })
            );

        });

    }


    // CLEAR HEADER SEARCH WHEN FILTERS ARE RESET

    if (clearFilters && headerSearch) {

        clearFilters.addEventListener("click", function () {

            headerSearch.value = "";

        });

    }


    // UPDATE PRODUCT RESULTS COUNT

    function updateProductCount() {

        if (!productContainer || !productCount) return;

        const count =
            productContainer.querySelectorAll(
                ".product-card"
            ).length;

        productCount.textContent =
            count === 1
                ? "1 product found"
                : count + " products found";

    }

    updateProductCount();


    // WATCH FOR PRODUCT FILTERING AND UPDATES

    if (productContainer) {

        const observer = new MutationObserver(
            updateProductCount
        );

        observer.observe(productContainer, {

            childList: true

        });

    }

});
/* =========================================
   SMARTMOB - SMART SEARCH SUGGESTIONS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const input =
        document.getElementById("header-search-input") ||
        document.getElementById("search");

    if (!input) return;


    // Search suggestions container

    const panel = document.createElement("div");

    panel.id = "sm-search-suggestions";

    panel.className = "sm-search-suggestions";

    panel.setAttribute("role", "listbox");

    panel.hidden = true;

    document.body.appendChild(panel);


    input.setAttribute("autocomplete", "off");
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("aria-controls", panel.id);


    let activeIndex = -1;


    // Close suggestions

    function closeSuggestions() {

        panel.hidden = true;

        activeIndex = -1;

        input.setAttribute("aria-expanded", "false");

        input.removeAttribute("aria-activedescendant");

    }


    // Position suggestions below search bar

    function positionSuggestions() {

        if (panel.hidden) return;

        const anchor =
            input.closest(".sm-header-search") || input;

        const rect = anchor.getBoundingClientRect();

        const viewportWidth =
            document.documentElement.clientWidth;

        const viewportHeight = window.innerHeight;

        if (
            rect.bottom < 0 ||
            rect.top > viewportHeight ||
            rect.width === 0
        ) {

            closeSuggestions();

            return;

        }

        const width = Math.min(
            Math.max(rect.width, 280),
            viewportWidth - 24
        );

        const left = Math.max(
            12,
            Math.min(rect.left, viewportWidth - width - 12)
        );

        const below =
            viewportHeight - rect.bottom - 16;

        const above = rect.top - 16;

        panel.style.width = width + "px";

        panel.style.left = left + "px";


        if (below < 200 && above > below) {

            panel.style.top = "auto";

            panel.style.bottom =
                (viewportHeight - rect.top + 8) + "px";

            panel.style.maxHeight =
                Math.max(0, Math.min(360, above)) + "px";

        } else {

            panel.style.bottom = "auto";

            panel.style.top = (rect.bottom + 8) + "px";

            panel.style.maxHeight =
                Math.max(0, Math.min(360, below)) + "px";

        }

    }


    // Load products

    function getSearchProducts() {

        try {

            const products = JSON.parse(
                localStorage.getItem("mobiles")
            );

            return Array.isArray(products)
                ? products
                : [];

        } catch (error) {

            return [];

        }

    }


    // Render matching products

    function showSuggestions() {

        const query = input.value.trim().toLowerCase();

        if (query.length < 1) {

            closeSuggestions();

            return;

        }

        const words = query.split(/\s+/);

        const products = getSearchProducts();

        const matches = products.filter(product => {

    const name = String(product.name || "").toLowerCase();
    const nameWords = name.split(/\s+/);

    return words.every(word =>
        nameWords.some(nameWord => nameWord.startsWith(word))
    );

}).sort((a, b) => {

    const first = String(a.name).toLowerCase().startsWith(query);
    const second = String(b.name).toLowerCase().startsWith(query);

    return Number(second) - Number(first);

}).slice(0, 5);


        panel.innerHTML = "";

        activeIndex = -1;

        input.removeAttribute("aria-activedescendant");


        // No matching products

        if (matches.length === 0) {

            panel.innerHTML = `

                <div class="sm-search-empty">

                    No matching products found.

                </div>

            `;

        }


        // Create suggestions

        matches.forEach((product, index) => {

            const link = document.createElement("a");

            link.className = "sm-search-result";

            link.id = "sm-result-" + index;

            link.href =
                "product-details.html?id=" +
                encodeURIComponent(product.id);

            link.setAttribute("role", "option");

            link.setAttribute("aria-selected", "false");

            link.tabIndex = -1;

            link.innerHTML = `

                <div class="sm-search-result-image">

                    <img alt="" loading="lazy">

                </div>

                <div class="sm-search-result-info">

                    <strong></strong>

                    <small></small>

                </div>

                <div class="sm-search-result-price"></div>

            `;

            link.querySelector("img").src = product.image;

            link.querySelector("strong").textContent =
                product.name;

            link.querySelector("small").textContent =

                (product.brand || "") + " · " +
                (product.category || "Mobiles");

            link.querySelector(".sm-search-result-price")
                .textContent =

                    "₹" + Number(product.price || 0)
                        link.textContent = product.name;

            panel.appendChild(link);

        });

        panel.hidden = false;

        input.setAttribute("aria-expanded", "true");

        positionSuggestions();

    }


    // Highlight keyboard-selected suggestion

    function highlightResult(index) {

        const results =
            panel.querySelectorAll(".sm-search-result");

        if (!results.length) return;

        activeIndex =
            (index + results.length) % results.length;

        results.forEach((result, i) => {

            const selected = i === activeIndex;

            result.classList.toggle("active", selected);

            result.setAttribute(
                "aria-selected",
                String(selected)
            );

        });

        input.setAttribute(

            "aria-activedescendant",

            results[activeIndex].id

        );

        results[activeIndex].scrollIntoView({
            block: "nearest"
        });

    }


    // Search input events

    input.addEventListener("input", showSuggestions);

    input.addEventListener("focus", showSuggestions);


    // Keyboard navigation

    input.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeSuggestions();

            return;

        }

        if (panel.hidden) return;

        const results =
            panel.querySelectorAll(".sm-search-result");

        if (!results.length) return;


        if (event.key === "ArrowDown") {

            event.preventDefault();

            highlightResult(activeIndex + 1);

        }


        if (event.key === "ArrowUp") {

            event.preventDefault();

            highlightResult(
                activeIndex < 0
                    ? results.length - 1
                    : activeIndex - 1
            );

        }


        if (
            event.key === "Enter" &&
            activeIndex >= 0
        ) {

            event.preventDefault();

            event.stopImmediatePropagation();

            window.location.href =
                results[activeIndex].href;

        }

    }, true);


    // Close when clicking outside

    document.addEventListener("pointerdown", function (event) {

        if (
            !panel.contains(event.target) &&
            event.target !== input
        ) {

            closeSuggestions();

        }

    });


    // Close when focus moves outside

    document.addEventListener("focusin", function (event) {

        if (
            !panel.contains(event.target) &&
            event.target !== input
        ) {

            closeSuggestions();

        }

    });


    // Keep panel aligned when resizing or scrolling

    window.addEventListener("resize", positionSuggestions);

    window.addEventListener(
        "scroll",
        positionSuggestions,
        true
    );

});