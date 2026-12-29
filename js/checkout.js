
// ======================================
// STEP 10: CHECKOUT FUNCTIONALITY
// ======================================

// Get cart data
function getCart() {
    return getSmartMobCart();
}
// ======================================
// SMARTMOB - COUPON SYSTEM
// ======================================

const availableCoupons = getSmartMobCoupons();

let appliedCoupon = null;
// ======================================
// APPLY AND REMOVE COUPONS
// ======================================

const couponInput = document.getElementById("coupon-code");
const applyCouponBtn = document.getElementById("apply-coupon-btn");
const couponMessage = document.getElementById("coupon-message");
const removeCouponBtn = document.getElementById("remove-coupon-btn");


function calculateCouponDiscount(subtotal) {
    if (!appliedCoupon) return 0;

    const coupon = availableCoupons[appliedCoupon];

    if (!coupon || !coupon.enabled) return 0;

    let discount = 0;

    if (coupon.type === "percentage") {
        discount = subtotal * coupon.discount / 100;
    } else if (coupon.type === "flat") {
        discount = coupon.discount;
    }

    discount = Math.min(discount, coupon.maximumDiscount);

    return Math.min(Math.round(discount), subtotal);
}



if (applyCouponBtn) {
    
if (applyCouponBtn) {
    applyCouponBtn.addEventListener("click", function () {
        const code = couponInput.value.trim().toUpperCase();
        const coupon = availableCoupons[code];

        const subtotal = getCart().reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const today = new Date();
        const todayString =
            today.getFullYear() + "-" +
            String(today.getMonth() + 1).padStart(2, "0") + "-" +
            String(today.getDate()).padStart(2, "0");

        if (!code) {
            appliedCoupon = null;
            couponMessage.textContent = "Please enter a coupon code.";
            couponMessage.className = "coupon-error";

        } else if (!coupon || !coupon.enabled) {
            appliedCoupon = null;
            couponMessage.textContent = "Invalid coupon code.";
            couponMessage.className = "coupon-error";

        } else if (coupon.expiryDate && todayString > coupon.expiryDate) {
            appliedCoupon = null;
            couponMessage.textContent = "This coupon has expired.";
            couponMessage.className = "coupon-error";

        } else if (subtotal < coupon.minimumPurchase) {
            appliedCoupon = null;
            couponMessage.textContent =
                `Minimum purchase of ₹${coupon.minimumPurchase.toLocaleString("en-IN")} required.`;
            couponMessage.className = "coupon-error";

        } else {
            appliedCoupon = code;
            couponMessage.textContent = `${code} applied successfully!`;
            couponMessage.className = "coupon-success";
            showCouponSuccessPopup(
    calculateCouponDiscount(subtotal),
    code
);
        }

        displayCheckout();
    });
}

if (removeCouponBtn) {
    removeCouponBtn.addEventListener("click", function () {
        appliedCoupon = null;
        couponInput.value = "";
        couponMessage.textContent = "Coupon removed.";
        couponMessage.className = "coupon-neutral";

        displayCheckout();
    });
}

}

// REMOVE APPLIED COUPON
if (removeCouponBtn) {
    removeCouponBtn.addEventListener("click", function () {
        appliedCoupon = null;
        couponInput.value = "";
        couponMessage.textContent = "Coupon removed.";
        displayCheckout();
    });
}



// Display order summary
function displayCheckout() {

    const checkoutItems =
        document.getElementById("checkout-items");

    const checkoutTotal =
        document.getElementById("checkout-total");

    const cart = getCart();
    const emptyCheckout =
    document.getElementById("sm-empty-checkout");

const checkoutContainer =
    document.querySelector(".checkout-container");

emptyCheckout.hidden = cart.length !== 0;
checkoutContainer.hidden = cart.length === 0;

document.querySelector(".place-order-btn").disabled =
    cart.length === 0;

    if (cart.length === 0) {

        checkoutItems.innerHTML =
            "<h3>Your cart is empty!</h3>";

        checkoutTotal.textContent = "0";

        document.querySelector(".place-order-btn").disabled = true;

        return;

    }

    let total = 0;

    checkoutItems.innerHTML = cart.map(item => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        return `

            <div class="checkout-item">

                <img src="${item.image}" alt="${item.name}">

                <div>

                    <h3>${item.name}</h3>

                    <p>Quantity: ${item.quantity}</p>

                    <p>Price: ₹${subtotal.toLocaleString("en-IN")}</p>

                </div>

            </div>

        `;

    }).join("");

    // Update subtotal
document.getElementById("checkout-subtotal").textContent =
    total.toLocaleString("en-IN");

// Calculate coupon discount
const discount = calculateCouponDiscount(total);

// Update discount amount
document.getElementById("checkout-discount").textContent =
    discount.toLocaleString("en-IN");

// Update final total
checkoutTotal.textContent =
    (total - discount).toLocaleString("en-IN");
    if (removeCouponBtn) {
    removeCouponBtn.style.display =
        appliedCoupon ? "inline-block" : "none";
}

}


// Place order
const checkoutForm =
    document.getElementById("checkout-form");

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();
    if (!isSmartMobLoggedIn()) {

    showLoginRequired("buy");

    return;

}

    const cart = getCart();

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    const name =
        document.getElementById("customer-name").value.trim();

    const email =
        document.getElementById("customer-email").value.trim();

    const phone =
        document.getElementById("customer-phone").value.trim();

    const address =
        document.getElementById("customer-address").value.trim();

    const city =
        document.getElementById("customer-city").value.trim();

    const pincode =
        document.getElementById("customer-pincode").value.trim();

    const payment =
        document.querySelector('input[name="payment"]:checked').value;

    // Calculate subtotal and coupon discount
const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
);

const discount = calculateCouponDiscount(subtotal);
const total = subtotal - discount;

    // Create order
    const order = {

    orderId: "SM" + Date.now(),

    accountEmail: JSON.parse(
        localStorage.getItem("loggedInUser")
    ).email.trim().toLowerCase(),

    customer: {
            name,
            email,
            phone,
            address,
            city,
            pincode
        },

        products: cart,

        subtotal: subtotal,
discount: discount,
couponCode: appliedCoupon || "",
total: total,

        paymentMethod: payment,

        orderDate: new Date().toLocaleString(),

orderDateISO: new Date().toISOString(),

        status: "Order Placed"

    };

    // Save order
    let orders = JSON.parse(
        localStorage.getItem("orders")
    ) || [];

    orders.push(order);

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

    // Clear shopping cart
    clearSmartMobCart();

    // Display confirmation
    alert(
        "Order placed successfully!\n" +
        "Order ID: " + order.orderId
    );

    // Open confirmation page
    window.location.href =
        "order-success.html?orderId=" +
        encodeURIComponent(order.orderId);

});


// Fill customer details from logged-in account
const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);

if (loggedInUser) {
    document.getElementById("customer-name").value =
        loggedInUser.name || "";

    document.getElementById("customer-email").value =
        loggedInUser.email || "";
}

// ======================================
// LOAD SAVED DELIVERY ADDRESSES
// ======================================

const savedAddressSelect = document.getElementById(
    "saved-address-select"
);

if (loggedInUser && savedAddressSelect) {

    const addressKey =
        "addresses_" + loggedInUser.email.toLowerCase();

    let savedAddresses = [];

    try {
        savedAddresses = JSON.parse(
            localStorage.getItem(addressKey)
        ) || [];
    } catch (error) {
        savedAddresses = [];
    }

    // Add saved addresses to dropdown

    savedAddresses.forEach(address => {

        const option = document.createElement("option");

        option.value = address.id;

        option.textContent =
            address.name + " - " +
            address.city + " (" +
            address.pincode + ")" +
            (address.isDefault ? " - Default" : "");

        savedAddressSelect.appendChild(option);

    });

    // Automatically select default address

    const defaultAddress = savedAddresses.find(
        address => address.isDefault
    );

    if (defaultAddress) {
        savedAddressSelect.value = defaultAddress.id;
        fillDeliveryAddress(defaultAddress);
    }

    // Fill checkout fields when customer selects an address

    savedAddressSelect.addEventListener("change", function() {

        const selectedAddress = savedAddresses.find(
            address => String(address.id) === this.value
        );

        if (selectedAddress) {

            fillDeliveryAddress(selectedAddress);

        } else {

            document.getElementById("customer-phone").value = "";
            document.getElementById("customer-address").value = "";
            document.getElementById("customer-city").value = "";
            document.getElementById("customer-pincode").value = "";

        }

    });

}


// ======================================
// FILL DELIVERY INFORMATION
// ======================================

function fillDeliveryAddress(address) {

    document.getElementById("customer-name").value =
        address.name || "";

    document.getElementById("customer-phone").value =
        address.phone || "";

    document.getElementById("customer-address").value =
        [address.line, address.state].filter(Boolean).join(", ");

    document.getElementById("customer-city").value =
        address.city || "";

    document.getElementById("customer-pincode").value =
        address.pincode || "";

}
// Initial display
displayCheckout();

// DISPLAY AVAILABLE COUPONS

function displayAvailableCoupons() {

    const section = couponInput?.closest(".coupon-section");

    if (!section || !applyCouponBtn || !getCart().length) return;

    if (document.getElementById("available-coupons")) return;

    const today = new Date();

    const todayString =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    const subtotal = getCart().reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const coupons = Object.entries(availableCoupons)
        .filter(([code, coupon]) =>
            coupon.enabled &&
            (!coupon.expiryDate ||
                coupon.expiryDate >= todayString)
        );

    const details = document.createElement("details");

    details.id = "available-coupons";
    details.className = "sm-available-coupons";

    const summary = document.createElement("summary");

    summary.textContent =
        `View Available Coupons (${coupons.length})`;

    details.appendChild(summary);

    const money = value =>
        "₹" + Number(value).toLocaleString("en-IN");

    if (coupons.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No active coupons available.";

        details.appendChild(message);
    }

    coupons.forEach(([code, coupon]) => {

        const card = document.createElement("div");

        card.className = "sm-available-coupon-card";

        card.innerHTML = `
            <div class="sm-available-coupon-top">

                <strong class="sm-offer-code"></strong>

                <strong class="sm-offer-discount"></strong>

            </div>

            <div class="sm-available-coupon-bottom">

                <div class="sm-offer-info">

                    <p class="sm-offer-minimum"></p>

                    <p class="sm-offer-maximum"></p>

                    <p class="sm-offer-expiry"></p>

                </div>

                <button type="button"
                        class="sm-use-coupon">
                    Apply
                </button>

            </div>
        `;

        card.querySelector(".sm-offer-code")
            .textContent = code;

        card.querySelector(".sm-offer-discount")
            .textContent =
                coupon.type === "percentage"
                    ? coupon.discount + "% OFF"
                    : money(coupon.discount) + " OFF";

        card.querySelector(".sm-offer-minimum")
            .textContent =
                "Minimum purchase: " +
                money(coupon.minimumPurchase);

        card.querySelector(".sm-offer-maximum")
            .textContent =
                "Maximum discount: " +
                money(coupon.maximumDiscount);

        if (coupon.expiryDate) {
            card.querySelector(".sm-offer-expiry")
                .textContent = "Valid until: " +
                    coupon.expiryDate.split("-").reverse().join("-");
        }

        const button = card.querySelector(".sm-use-coupon");

        if (subtotal < coupon.minimumPurchase) {

            button.disabled = true;
            button.textContent = "Not eligible";

        }

        button.addEventListener("click", function () {

            couponInput.value = code;

            applyCouponBtn.click();

            if (appliedCoupon === code) {
                details.open = false;
            }

        });

        details.appendChild(card);

    });

    section.appendChild(details);

}

displayAvailableCoupons();

// COUPON SUCCESS POPUP

function showCouponSuccessPopup(discount, code) {

    if (discount <= 0) return;

    const existing = document.getElementById(
        "sm-coupon-success-popup"
    );

    if (existing) {
        existing.remove();
    }

    const popup = document.createElement("dialog");

    popup.id = "sm-coupon-success-popup";

    popup.className = "sm-coupon-success-popup";

    popup.setAttribute(
        "aria-labelledby",
        "sm-coupon-popup-title"
    );

    popup.innerHTML = `

        <div class="sm-coupon-celebration">
            🎉
        </div>

        <div class="sm-coupon-success-code"></div>

        <h2 id="sm-coupon-popup-title">
            Congratulations!
        </h2>

        <p>You saved</p>

        <div class="sm-coupon-saved-amount"></div>

        <p class="sm-coupon-success-description">
            Your discount has been applied successfully.
        </p>

        <button type="button"
                class="sm-coupon-popup-close">
            Awesome!
        </button>

    `;

    popup.querySelector(".sm-coupon-success-code")
        .textContent = code + " APPLIED";

    popup.querySelector(".sm-coupon-saved-amount")
        .textContent =
            "₹" + discount.toLocaleString("en-IN");

    popup.querySelector(".sm-coupon-popup-close")
        .addEventListener("click", function () {

            popup.close();

        });

    popup.addEventListener("close", function () {

        popup.remove();

    });

    document.body.appendChild(popup);

    popup.showModal();

}