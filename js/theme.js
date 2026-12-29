document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("smartmob-theme") || "light";

    document.documentElement.setAttribute("data-theme", savedTheme);

    let themeButton = document.getElementById("theme-toggle");

    // Create the toggle automatically if this page doesn't have one
    if (!themeButton) {
        themeButton = document.createElement("button");
        themeButton.id = "theme-toggle";
        themeButton.type = "button";

        const nav = document.querySelector("header nav");
        const header = document.querySelector("header");

        if (nav) {
            nav.appendChild(themeButton);
        } else if (header) {
            header.appendChild(themeButton);
        }
    }

    if (!themeButton) return;

    function updateButton(theme) {
        if (theme === "dark") {
            themeButton.textContent = "☀️";
            themeButton.setAttribute("aria-label", "Switch to light mode");
            themeButton.title = "Switch to light mode";
        } else {
            themeButton.textContent = "🌙";
            themeButton.setAttribute("aria-label", "Switch to dark mode");
            themeButton.title = "Switch to dark mode";
        }
    }

    updateButton(savedTheme);

    themeButton.addEventListener("click", () => {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("smartmob-theme", newTheme);

        updateButton(newTheme);
    });
});
/* =========================================
   STEP 21 - UNIFIED SMARTMOB HEADER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const header = document.querySelector("body > header");

    if (!header) return;


    // Preserve the redesigned homepage navigation

    if (header.classList.contains("sm-header")) return;


    const heading = header.querySelector(":scope > h2");

    if (!heading) return;

    const headingText = heading.textContent.trim().toUpperCase();

    if (headingText !== "SMARTMOB" &&
        headingText !== "SMARTMOB ADMIN") {
        return;
    }

    const isAdmin = headingText.includes("ADMIN");


    // Apply shared header design

    header.classList.add("sm-shared-header");


    // Create SmartMob logo

    const logo = document.createElement("a");

    logo.className = "sm-shared-logo";

    logo.href = isAdmin ? "admin.html" : "index.html";

    logo.setAttribute(
        "aria-label",
        isAdmin ? "SmartMob Admin Dashboard" : "SmartMob Home"
    );

    logo.innerHTML = `

        <span class="sm-shared-logo-icon">

            <span class="sm-shared-phone-icon"></span>

        </span>

        <span class="sm-shared-logo-text">
            Smart<span>Mob</span>
        </span>

        ${isAdmin
            ? '<span class="sm-shared-admin-label">Admin</span>'
            : ""}

    `;

    heading.replaceWith(logo);


    // Highlight the current navigation link

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    header.querySelectorAll("nav > a").forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("sm-current-link");

            link.setAttribute("aria-current", "page");

        }

    });

});

/* =========================================
   STEP 23 - SMARTMOB TOAST NOTIFICATIONS
========================================= */

function smToast(message, type = "success") {

    const types = {
        success: { title: "Success", icon: "✓" },
        error: { title: "Error", icon: "×" },
        warning: { title: "Warning", icon: "!" },
        info: { title: "Information", icon: "i" }
    };

    const config = types[type] || types.info;

    let container = document.getElementById("sm-toast-container");

    if (!container) {

        container = document.createElement("div");

        container.id = "sm-toast-container";

        document.body.appendChild(container);

    }

    const toast = document.createElement("div");

    toast.className = "sm-global-toast " + type;

    toast.innerHTML = `

        <div class="sm-toast-icon"></div>

        <div class="sm-toast-content" role="status">

            <strong></strong>

            <p></p>

        </div>

        <button type="button"
                class="sm-toast-close"
                aria-label="Dismiss notification">

            ×

        </button>

    `;

    container.appendChild(toast);

    toast.querySelector(".sm-toast-icon").textContent =
        config.icon;

    requestAnimationFrame(() => {

        toast.querySelector("strong").textContent = config.title;

        toast.querySelector("p").textContent = message;

    });

    function removeToast() {

        toast.classList.add("sm-toast-exit");

        setTimeout(() => toast.remove(), 250);

    }

    const timer = setTimeout(removeToast, 4000);

    toast.querySelector(".sm-toast-close")
        .addEventListener("click", function () {

            clearTimeout(timer);

            removeToast();

        });

}


/* =========================================
   SMARTMOB CONFIRMATION MODAL
========================================= */

function smConfirm(
    title,
    message,
    confirmText = "Confirm"
) {

    return new Promise(resolve => {

        if (document.querySelector(".sm-confirm-dialog[open]")) {

            resolve(false);

            return;

        }

        const dialog = document.createElement("dialog");

        dialog.className = "sm-confirm-dialog";

        dialog.setAttribute("aria-labelledby", "sm-confirm-title");
        dialog.setAttribute("aria-describedby", "sm-confirm-message");

        dialog.innerHTML = `

            <div class="sm-confirm-icon">!</div>

            <h2 id="sm-confirm-title"></h2>

            <p id="sm-confirm-message"></p>

            <form method="dialog"
                  class="sm-confirm-actions">

                <button value="cancel"
                        class="sm-confirm-cancel"
                        autofocus>

                    Cancel

                </button>

                <button value="confirm"
                        class="sm-confirm-accept">

                </button>

            </form>

        `;

        dialog.querySelector("h2").textContent = title;

        dialog.querySelector("p").textContent = message;

        dialog.querySelector(".sm-confirm-accept").textContent =
            confirmText;

        document.body.appendChild(dialog);
        // Remember the current page before login or signup

dialog.querySelectorAll(
    ".sm-login-popup-button, .sm-login-popup-signup a"
).forEach(link => {

    link.addEventListener("click", function () {

        sessionStorage.setItem(

            "smartmobReturnPage",

            window.location.pathname +
            window.location.search +
            window.location.hash

        );

    });

});

        dialog.addEventListener("close", function () {

            const confirmed = dialog.returnValue === "confirm";

            dialog.remove();

            resolve(confirmed);

        }, { once: true });


        if (typeof dialog.showModal === "function") {

            dialog.showModal();

        } else {

            dialog.remove();

            resolve(window.confirm(message));

        }

    });

}

/* =========================================
   SMARTMOB - LOGIN REQUIRED POPUP
========================================= */

// Check whether the customer is logged in

function isSmartMobLoggedIn() {

    try {

        const user = JSON.parse(
            localStorage.getItem("loggedInUser")
        );

        return Boolean(user && user.email);

    } catch (error) {

        return false;

    }

}


// Display login required popup

function showLoginRequired(action = "cart") {

    if (document.querySelector("#sm-login-required-dialog")) {
        return;
    }

    const message = action === "wishlist"

        ? "Please log in to your SmartMob account to save products to your wishlist."

        : action === "buy"

            ? "Please log in to your SmartMob account to purchase this product."

            : "Please log in to your SmartMob account to add products to your cart.";


    const dialog = document.createElement("dialog");

    dialog.id = "sm-login-required-dialog";

    dialog.setAttribute("aria-labelledby", "sm-login-title");
    dialog.setAttribute("aria-describedby", "sm-login-description");

    dialog.innerHTML = `

        <div class="sm-login-popup-icon">

            🔒

        </div>

        <h2 id="sm-login-title">
            Login Required
        </h2>

        <p id="sm-login-description"></p>

        <div class="sm-login-popup-actions">

            <button type="button"
                    class="sm-login-popup-cancel"
                    autofocus>

                Cancel

            </button>

            <a href="login.html"
               class="sm-login-popup-button">

                Login →

            </a>

        </div>

        <div class="sm-login-popup-signup">

            New to SmartMob?

            <a href="signup.html">
                Create Account
            </a>

        </div>

    `;

    dialog.querySelector("#sm-login-description")
        .textContent = message;

    document.body.appendChild(dialog);
    // Pass the current page to the login URL

const loginLink = dialog.querySelector(
    ".sm-login-popup-button"
);

const currentPage =
    window.location.pathname +
    window.location.search +
    window.location.hash;

loginLink.href =
    "login.html?returnTo=" +
    encodeURIComponent(currentPage);


    // Cancel popup

    dialog.querySelector(".sm-login-popup-cancel")
        .addEventListener("click", function () {

            dialog.close();

        });


    // Remove popup after closing

    dialog.addEventListener("close", function () {

        dialog.remove();

    }, { once: true });


    dialog.showModal();

}


// Prevent guest users from adding products

document.addEventListener("click", function (event) {

    if (!(event.target instanceof Element)) return;

    const wishlistButton = event.target.closest(
        ".wishlist-btn, .sm-details-wishlist"
    );

    const buyButton = event.target.closest(
        "#buy-now, .buy-now-btn"
    );

    const cartButton = event.target.closest(
        ".add-cart, #details-add-cart, .details-cart-btn, .sm-wishlist-cart"
    );


    // Ignore unrelated buttons

    if (!wishlistButton && !buyButton && !cartButton) {
        return;
    }


    // Allow logged-in customers

    if (isSmartMobLoggedIn()) return;


    // Stop the original add-to-cart or wishlist action

    event.preventDefault();

    event.stopImmediatePropagation();


    // Display appropriate login message

    if (wishlistButton) {

        showLoginRequired("wishlist");

    } else if (buyButton) {

        showLoginRequired("buy");

    } else {

        showLoginRequired("cart");

    }

}, true);
// SMARTMOB PRODUCT IMAGE FALLBACK

(function () {

    const fallbackImage =
        new URL("favicon.svg", document.baseURI).href;

    const productImages = [
        ".product-card img",
        ".details-image img",
        ".cart-item img",
        ".mini-cart-item img",
        ".sm-wishlist-image img",
        ".checkout-item img",
        ".customer-order-product-image",
        ".admin-order-product-image"
    ].join(", ");

    function handleBrokenImage(img) {

        if (!(img instanceof HTMLImageElement)) return;

        if (!img.matches(productImages)) return;

        if (img.src === fallbackImage) return;

        img.src = fallbackImage;
        img.title = "Product image unavailable";

    }

    document.addEventListener("error", function (event) {
        handleBrokenImage(event.target);
    }, true);

    function checkImages() {

        document.querySelectorAll(productImages)
            .forEach(img => {

                if (img.complete && img.naturalWidth === 0) {
                    handleBrokenImage(img);
                }

            });

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", checkImages);
    } else {
        checkImages();
    }

})();