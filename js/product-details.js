
// ==========================================
// SMARTMOB
// PRODUCT DETAILS, SPECIFICATIONS & REVIEWS
// ==========================================


// ==========================================
// STEP 1: DEFAULT MOBILE PRODUCTS
// ==========================================

// Load products from common storage

let mobiles = getSmartMobProducts();

const urlParams = new URLSearchParams(
    window.location.search
);

const productId = Number(urlParams.get("id"));

const product = mobiles.find(
    item => String(item.id) === String(productId)
);

const productDetails =
    document.getElementById("product-details");


// ==========================================
// STEP 4: HTML SAFE TEXT
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// ==========================================
// STEP 5: DISPLAY PRODUCT SPECIFICATIONS
// ==========================================


function displaySpecifications(product) {

    const specifications = product.specifications || {};

    const specificationRows = Object.entries(specifications)
        .filter(([key, value]) =>
            String(value ?? "").trim() !== ""
        )
        .map(([key, value]) => `
            <tr>
                <th>${escapeHTML(
                    key.replace(/([A-Z])/g, " $1")
                       .replace(/^./, letter => letter.toUpperCase())
                )}</th>
                <td>${escapeHTML(value)}</td>
            </tr>
        `).join("");

    const technicalSpecifications = specificationRows
        ? specificationRows
        : `
            <tr>
                <td colspan="2">
                    Specifications not added yet.
                </td>
            </tr>
        `;

    return `
        <div class="specifications">

            <h2>Product Information</h2>

            <table>
                <tr>
                    <th>Product Name</th>
                    <td>${escapeHTML(product.name)}</td>
                </tr>

                <tr>
                    <th>Brand</th>
                    <td>${escapeHTML(product.brand)}</td>
                </tr>

                <tr>
                    <th>Category</th>
                    <td>${escapeHTML(product.category || "Mobiles")}</td>
                </tr>

                <tr>
                    <th>Price</th>
                    <td>₹${Number(product.price || 0).toLocaleString("en-IN")}</td>
                </tr>

                <tr>
                    <th>Discount</th>
                    <td>${escapeHTML(product.discount || "0%")}</td>
                </tr>

                <tr>
                    <th>Availability</th>
                    <td>In Stock</td>
                </tr>
            </table>

            <details class="technical-specs-dropdown">

                <summary>
                    Technical Specifications
                    <span class="dropdown-arrow">▼</span>
                </summary>

                <table>
                    ${technicalSpecifications}
                </table>

            </details>

        </div>
    `;
}



// ==========================================
// STEP 6: DISPLAY PRODUCT DETAILS
// ==========================================

function displayProductDetails() {

    if (!productDetails) return;

    if (!product) {

        productDetails.innerHTML = `
            <h2>Product not found!</h2>
            <a href="products.html">Back to Products</a>
        `;

        return;
    }
    const currentPrice = Number(product.price) || 0;

const originalPrice = Number(product.oldPrice) || 0;

const discountPercent = originalPrice > currentPrice
    ? Math.round(
        ((originalPrice - currentPrice) / originalPrice) * 100
    )
    : 0;

    productDetails.innerHTML = `

        <!-- PRODUCT BREADCRUMB -->

<div class="sm-details-breadcrumb">

    <a href="index.html">
        Home
    </a>

    <span>›</span>

    <a href="products.html">
        Products
    </a>

    <span>›</span>

    <span class="sm-current-product">
        ${escapeHTML(product.name)}
    </span>

</div>


<!-- PREMIUM PRODUCT DETAILS -->

<div class="details-container">

    <!-- Product Image -->

    <div class="details-image">

        <!-- Wishlist Button -->

        <button type="button"
                id="details-wishlist-btn"
                class="sm-details-wishlist"
                aria-label="Add to wishlist"
                aria-pressed="false"
                title="Add to wishlist">

            ♡

        </button>

        <img
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}">

    </div>


    <!-- Product Information -->

    <div class="details-info">

        <!-- Brand -->

        <p class="details-brand">

            ${escapeHTML(product.brand)}

        </p>


        <!-- Product Name -->

        <h1>

            ${escapeHTML(product.name)}

        </h1>


        <!-- Customer Rating -->

        <div class="details-rating">

            <span id="average-rating">

                No ratings yet

            </span>

            <span id="review-count"></span>

        </div>


        <!-- Price Section -->

        <div class="sm-details-pricing">

            <h2 class="details-price">

                ₹${currentPrice.toLocaleString("en-IN")}

            </h2>

            ${originalPrice > currentPrice ? `

                <div class="sm-details-price-row">

                    <p class="details-old-price">

                        ₹${originalPrice.toLocaleString("en-IN")}

                    </p>

                    <span class="details-discount">

                        ${discountPercent}% OFF

                    </span>

                </div>

            ` : ""}

        </div>


        <!-- Availability -->

        <p class="stock-status">

            ● Available to order

        </p>


        <!-- Product Description -->

        <p class="details-description">

            Explore the ${escapeHTML(product.name)}
            from ${escapeHTML(product.brand)}.

            Discover its features and enjoy
            shopping with SmartMob.

        </p>


        <!-- Product Action Buttons -->

        <div class="details-buttons">

            <button type="button"
                    class="details-cart-btn"
                    id="details-add-cart">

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

                Add to Cart

            </button>


            <button type="button"
                    class="buy-now-btn"
                    id="buy-now">

                Buy Now

                <span aria-hidden="true">→</span>

            </button>

        </div>

    </div>

</div>

        ${displaySpecifications(product)}

        <!-- CUSTOMER REVIEWS -->

        <div class="reviews-section">

            <h2>Customer Reviews & Ratings</h2>

            <div class="average-rating">

                <h3 id="review-average">
                    No ratings yet
                </h3>

                <p id="total-reviews">
                    Be the first to review!
                </p>

            </div>

            <div class="review-form">

                <h3>Write a Review</h3>

                <form id="review-form">

                    <input
                        type="text"
                        id="review-name"
                        placeholder="Your Name"
                        required
                    >

                    <label for="review-rating">
                        Select Your Rating
                    </label>

                    <select id="review-rating" required>

                        <option value="">
                            Choose Rating
                        </option>

                        <option value="5">
                            ⭐⭐⭐⭐⭐ - Excellent
                        </option>

                        <option value="4">
                            ⭐⭐⭐⭐ - Very Good
                        </option>

                        <option value="3">
                            ⭐⭐⭐ - Good
                        </option>

                        <option value="2">
                            ⭐⭐ - Average
                        </option>

                        <option value="1">
                            ⭐ - Poor
                        </option>

                    </select>

                    <textarea
                        id="review-text"
                        placeholder="Write your review..."
                        required
                    ></textarea>

                    <button type="submit">
                        Submit Review
                    </button>

                </form>

            </div>

            <div class="customer-reviews">

                <h3>What Customers Say</h3>

                <div id="reviews-list"></div>

            </div>

        </div>

    `;


    // ======================================
    // ADD TO CART BUTTON
    // ======================================

    document.getElementById("details-add-cart")
    .addEventListener("click", function() {

        addProductToCart();

        // Create or update the floating cart first

        if (typeof updateMiniCartIcon === "function") {

            updateMiniCartIcon();

        }

        // Get the currently displayed product image

        const productImage =
            document.querySelector(".details-image img");

        // Fly the product image towards the cart

        if (
            typeof animateProductToCart === "function" &&
            productImage
        ) {

            animateProductToCart(
                productImage.currentSrc || productImage.src,
                productImage
            );

        }

    });


    // ======================================
    // BUY NOW BUTTON
    // ======================================

    document.getElementById("buy-now")
        .addEventListener("click", function() {

            addProductToCart();

            window.location.href = "checkout.html";

        });

}


// ==========================================
// STEP 7: ADD PRODUCT TO CART
// ==========================================

function addProductToCart() {

    if (!product) return;

    // Get the cart belonging to the currently logged-in user
    let cart = getSmartMobCart();

    const existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    // Save the updated cart for this user
    saveSmartMobCart(cart);

}


// ==========================================
// STEP 8: GET PRODUCT REVIEWS
// ==========================================

function getProductReviews() {

    try {

        const reviews = JSON.parse(
            localStorage.getItem("reviews_" + productId)
        );

        return Array.isArray(reviews) ? reviews : [];

    } catch (error) {

        return [];

    }

}


// ==========================================
// STEP 9: DISPLAY CUSTOMER REVIEWS
// ==========================================

function displayReviews() {

    if (!product) return;

    const reviews = getProductReviews();

    const reviewsList =
        document.getElementById("reviews-list");

    const averageRating =
        document.getElementById("review-average");

    const totalReviews =
        document.getElementById("total-reviews");

    const detailsRating =
        document.getElementById("average-rating");

    const reviewCount =
        document.getElementById("review-count");


    if (
        !reviewsList ||
        !averageRating ||
        !totalReviews ||
        !detailsRating ||
        !reviewCount
    ) {
        return;
    }


    // Calculate average rating

    if (reviews.length > 0) {

        const totalRating = reviews.reduce(
            (sum, review) =>
                sum + Number(review.rating || 0),
            0
        );

        const average = totalRating / reviews.length;

        const roundedAverage = average.toFixed(1);

        averageRating.textContent =
            "⭐ " + roundedAverage + " / 5";

        totalReviews.textContent =
            reviews.length + " customer reviews";

        detailsRating.textContent =
            "⭐ " + roundedAverage + " / 5";

        reviewCount.textContent =
            "(" + reviews.length + " reviews)";

    } else {

        averageRating.textContent = "No ratings yet";

        totalReviews.textContent =
            "Be the first to review!";

        detailsRating.textContent = "No ratings yet";

        reviewCount.textContent = "";

    }


    // Display individual reviews

    if (reviews.length === 0) {

        reviewsList.innerHTML = `
            <p>No reviews yet. Write the first review!</p>
        `;

        return;

    }


    reviewsList.innerHTML = [...reviews].reverse().map(review => `

        <div class="review-card">

            <h4>
                ${escapeHTML(review.name)}
            </h4>

            <p class="review-stars">
                ${"⭐".repeat(
                    Math.min(5, Math.max(0, Number(review.rating) || 0))
                )}
            </p>

            <p>
                ${escapeHTML(review.text)}
            </p>

            <small>
                ${escapeHTML(review.date || "")}
            </small>

        </div>

    `).join("");

}


// ==========================================
// STEP 10: SUBMIT CUSTOMER REVIEW
// ==========================================

function setupReviewForm() {

    const reviewForm =
        document.getElementById("review-form");

    if (!reviewForm || !product) return;


    reviewForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("review-name").value.trim();

        const rating =
            Number(document.getElementById("review-rating").value);

        const reviewText =
            document.getElementById("review-text").value.trim();


        // Validate review

        if (
            !name ||
            !reviewText ||
            !Number.isInteger(rating) ||
            rating < 1 ||
            rating > 5
        ) {

            alert("Please enter all review details!");

            return;

        }


        // Get existing reviews

        const reviews = getProductReviews();


        // Create new review

        const newReview = {

            name: name,

            rating: rating,

            text: reviewText,

            date: new Date().toLocaleDateString()

        };


        // Save review

        reviews.push(newReview);

        localStorage.setItem(
            "reviews_" + productId,
            JSON.stringify(reviews)
        );


        // Show success message

        alert("Thank you! Your review has been submitted!");


        // Clear form

        reviewForm.reset();


        // Update reviews and average rating

        displayReviews();

    });

}


// ==========================================
// STEP 11: INITIALIZE PAGE
// ==========================================

if (productDetails) {

    if (product) {

        displayProductDetails();

        setupReviewForm();

        displayReviews();

    } else {

        productDetails.innerHTML = `
            <h2>Product not found!</h2>
            <a href="products.html">Back to Products</a>
        `;

    }

}
/* ==========================================
   PRODUCT DETAILS - WISHLIST FUNCTIONALITY
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const wishlistButton =
        document.getElementById("details-wishlist-btn");

    if (!wishlistButton || !product) return;


    function updateDetailsWishlist() {

        const wishlist = getSmartMobWishlist();

        const isWishlisted = wishlist.some(
            item =>
                Number(item.id) === Number(product.id)
        );

        wishlistButton.textContent =
            isWishlisted ? "♥" : "♡";

        wishlistButton.classList.toggle(
            "active",
            isWishlisted
        );

        wishlistButton.setAttribute(
            "aria-pressed",
            String(isWishlisted)
        );

        wishlistButton.setAttribute(
            "aria-label",
            isWishlisted
                ? "Remove from wishlist"
                : "Add to wishlist"
        );

        wishlistButton.title =
            isWishlisted
                ? "Remove from wishlist"
                : "Add to wishlist";

    }


    wishlistButton.addEventListener("click", function () {

        let wishlist = getSmartMobWishlist();

        const isWishlisted = wishlist.some(
            item =>
                Number(item.id) === Number(product.id)
        );

        if (isWishlisted) {

            wishlist = wishlist.filter(
                item =>
                    Number(item.id) !== Number(product.id)
            );

        } else {

            wishlist.push(product);

        }

        saveSmartMobWishlist(wishlist);

        updateDetailsWishlist();

    });


    updateDetailsWishlist();

    window.addEventListener(
        "storage",
        updateDetailsWishlist
    );

});

/* =========================================
   STEP 24 - PRODUCT IMAGE GALLERY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    if (!product) return;

    const imagePanel = document.querySelector(".details-image");

    if (!imagePanel) return;

    const mainImage = imagePanel.querySelector("img");

    if (!mainImage) return;


    // Get all available product images

    const galleryImages = [...new Set([

        product.image,

        ...(Array.isArray(product.images)
            ? product.images
            : [])

    ].filter(url => typeof url === "string" && url.trim()))];

    if (galleryImages.length === 0) return;

    let currentImageIndex = 0;


    // Create gallery wrapper

    const gallery = document.createElement("div");

    gallery.className = "sm-product-gallery";

    imagePanel.before(gallery);

    gallery.appendChild(imagePanel);


    // Create thumbnail section

    const thumbnails = document.createElement("div");

    thumbnails.className = "sm-gallery-thumbnails";


    function selectGalleryImage(index) {

        currentImageIndex = index;

        mainImage.src = galleryImages[index];

        thumbnails.querySelectorAll("button")
            .forEach((button, buttonIndex) => {

                const selected = buttonIndex === index;

                button.classList.toggle("active", selected);

                button.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

            });

    }


    // Display thumbnails only when there are multiple images

    if (galleryImages.length > 1) {

        galleryImages.forEach((url, index) => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "sm-gallery-thumbnail";

            button.setAttribute(
                "aria-label",
                "View product image " + (index + 1)
            );

            const image = document.createElement("img");

            image.src = url;

            image.alt = product.name + " image " + (index + 1);

            image.loading = "lazy";

            button.appendChild(image);

            button.addEventListener("click", function () {

                selectGalleryImage(index);

            });

            thumbnails.appendChild(button);

        });

        gallery.appendChild(thumbnails);

    }


    // Enlarge image button

    const enlargeButton = document.createElement("button");

    enlargeButton.type = "button";

    enlargeButton.className = "sm-enlarge-image";

    enlargeButton.textContent = "＋ View Image";

    gallery.appendChild(enlargeButton);


    // Full-size image viewer

    function openImageViewer() {

        const dialog = document.createElement("dialog");

        dialog.className = "sm-image-viewer";

        dialog.setAttribute("aria-label", product.name + " image viewer");

        dialog.innerHTML = `

            <div class="sm-image-viewer-header">

                <span class="sm-image-viewer-title"></span>

                <button type="button"
                        class="sm-image-viewer-close"
                        aria-label="Close image viewer">

                    ×

                </button>

            </div>

            <div class="sm-image-viewer-content">

                <img alt="Enlarged product image">

            </div>

            <div class="sm-image-viewer-actions">

    <button type="button"
            class="sm-viewer-prev"
            aria-label="Previous image">
        ‹
    </button>

    <span class="sm-viewer-count" aria-live="polite"></span>

    <button type="button" class="sm-zoom-toggle">
        Zoom In +
    </button>

    <button type="button"
            class="sm-viewer-next"
            aria-label="Next image">
        ›
    </button>

</div>

        `;

        const viewerImage = dialog.querySelector("img");

        const viewerContent =
            dialog.querySelector(".sm-image-viewer-content");

        const zoomButton =
            dialog.querySelector(".sm-zoom-toggle");

        dialog.querySelector(".sm-image-viewer-title")
            .textContent = product.name;

        viewerImage.src = galleryImages[currentImageIndex];

        viewerImage.alt = product.name;
        // Image viewer navigation

const prevButton = dialog.querySelector(".sm-viewer-prev");
const nextButton = dialog.querySelector(".sm-viewer-next");
const imageCount = dialog.querySelector(".sm-viewer-count");

function updateViewerImage() {

    viewerImage.src = galleryImages[currentImageIndex];

    viewerImage.alt =
        product.name + " image " + (currentImageIndex + 1);

    imageCount.textContent =
        (currentImageIndex + 1) + " / " + galleryImages.length;

    viewerContent.classList.remove("zoomed");
    zoomButton.textContent = "Zoom In +";

    viewerContent.scrollTop = 0;
    viewerContent.scrollLeft = 0;

}

function changeViewerImage(direction) {

    const nextIndex =
        (currentImageIndex + direction + galleryImages.length)
        % galleryImages.length;

    selectGalleryImage(nextIndex);

    updateViewerImage();

}

prevButton.addEventListener("click", function () {
    changeViewerImage(-1);
});

nextButton.addEventListener("click", function () {
    changeViewerImage(1);
});

// Mobile image swipe navigation

let touchStartX = null;
let touchStartY = null;

viewerContent.addEventListener("touchstart", function (event) {

    touchStartX = null;
    touchStartY = null;

    if (event.touches.length !== 1) return;

    if (viewerContent.classList.contains("zoomed")) return;

    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;

}, { passive: true });

viewerContent.addEventListener("touchend", function (event) {

    if (touchStartX === null || touchStartY === null) return;

    const differenceX =
        touchStartX - event.changedTouches[0].clientX;

    const differenceY =
        touchStartY - event.changedTouches[0].clientY;

    touchStartX = null;
    touchStartY = null;

    if (galleryImages.length <= 1) return;

    if (
        Math.abs(differenceX) > 50 &&
        Math.abs(differenceX) > Math.abs(differenceY)
    ) {

        changeViewerImage(differenceX > 0 ? 1 : -1);

    }

}, { passive: true });

viewerContent.addEventListener("touchcancel", function () {
    touchStartX = null;
    touchStartY = null;
});

// Keyboard navigation

dialog.addEventListener("keydown", function (event) {

    if (galleryImages.length <= 1) return;

    if (event.key === "ArrowLeft") {

        event.preventDefault();
        changeViewerImage(-1);

    } else if (event.key === "ArrowRight") {

        event.preventDefault();
        changeViewerImage(1);

    }

});

// Hide navigation for single-image products

prevButton.hidden = galleryImages.length <= 1;
nextButton.hidden = galleryImages.length <= 1;
imageCount.hidden = galleryImages.length <= 1;

updateViewerImage();


        // Zoom in and out

        zoomButton.addEventListener("click", function () {

            const zoomed =
                viewerContent.classList.toggle("zoomed");

            zoomButton.textContent = zoomed
                ? "Zoom Out −"
                : "Zoom In +";

            viewerContent.scrollTop = 0;
            viewerContent.scrollLeft = 0;

        });


        // Close image viewer

        dialog.querySelector(".sm-image-viewer-close")
            .addEventListener("click", function () {

                dialog.close();

            });

        dialog.addEventListener("close", function () {

            dialog.remove();

            enlargeButton.focus();

        }, { once: true });

        document.body.appendChild(dialog);

        dialog.showModal();

    }


    mainImage.addEventListener("click", openImageViewer);

    enlargeButton.addEventListener("click", openImageViewer);

    selectGalleryImage(0);

});