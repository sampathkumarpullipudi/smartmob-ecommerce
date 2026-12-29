
document.addEventListener("DOMContentLoaded", function () {
    const couponForm = document.getElementById("coupon-form");
    const couponCode = document.getElementById("admin-coupon-code");
    const couponType = document.getElementById("admin-coupon-type");
    const couponDiscount = document.getElementById("admin-coupon-discount");
    const couponMinimum = document.getElementById("admin-coupon-minimum");
    const couponMaximum = document.getElementById("admin-coupon-maximum");
    const couponExpiry = document.getElementById("admin-coupon-expiry");
    const couponList = document.getElementById("admin-coupon-list");
    const formHeading = document.getElementById("coupon-form-heading");
    const saveButton = document.getElementById("save-coupon-btn");
    const cancelButton = document.getElementById("cancel-coupon-edit");

    let coupons = getSmartMobCoupons();
    let editingCode = null;
    // Custom discount type buttons

const typeButtons = document.querySelectorAll(
    ".sm-coupon-type-buttons button"
);

function syncCouponType() {

    typeButtons.forEach(button => {

        const selected =
            button.dataset.type === couponType.value;

        button.classList.toggle("active", selected);

        button.setAttribute("aria-pressed", String(selected));

    });

}

typeButtons.forEach(button => {

    button.addEventListener("click", function () {

        couponType.value = button.dataset.type;

        syncCouponType();

    });

});

syncCouponType();

   function renderCoupons() {

    couponList.innerHTML = "";

    const codes = Object.keys(coupons);

    if (codes.length === 0) {

        couponList.textContent = "No coupons created yet.";

        return;

    }

    const today = new Date();

    const todayString =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");


    codes.forEach(function (code) {

        const coupon = coupons[code];

        const expired =
            coupon.expiryDate && coupon.expiryDate < todayString;

        const card = document.createElement("div");

        card.className = "coupon-admin-card";

        card.innerHTML = `

            <div class="sm-coupon-card-top">

                <div class="sm-coupon-code"></div>

                <div class="sm-coupon-status"></div>

            </div>

            <div class="sm-coupon-offer"></div>

            <div class="sm-coupon-details">

                <div>
                    <p>Minimum Purchase</p>
                    <strong class="sm-coupon-minimum"></strong>
                </div>

                <div>
                    <p>Maximum Discount</p>
                    <strong class="sm-coupon-maximum"></strong>
                </div>

            </div>

            <div class="sm-coupon-expiry"></div>

            <div class="sm-coupon-card-actions"></div>

        `;

        const status = card.querySelector(".sm-coupon-status");

        card.querySelector(".sm-coupon-code").textContent =
            coupon.code;

        card.querySelector(".sm-coupon-offer").textContent =

            coupon.type === "percentage"
                ? coupon.discount + "% OFF"
                : "₹" + Number(coupon.discount)
                    .toLocaleString("en-IN") + " OFF";

        card.querySelector(".sm-coupon-minimum").textContent =
            "₹" + Number(coupon.minimumPurchase)
                .toLocaleString("en-IN");

        card.querySelector(".sm-coupon-maximum").textContent =
            "₹" + Number(coupon.maximumDiscount)
                .toLocaleString("en-IN");

        card.querySelector(".sm-coupon-expiry").textContent =
            coupon.expiryDate
                ? "Expires on: " +
                    coupon.expiryDate.split("-").reverse().join("-")
                : "No expiry date";


        // Coupon status

        if (!coupon.enabled) {

            status.textContent = "Disabled";
            status.classList.add("disabled");

        } else if (expired) {

            status.textContent = "Expired";
            status.classList.add("expired");

        } else {

            status.textContent = "Active";
            status.classList.add("active");

        }

// Copy Coupon Code button

const copyButton = document.createElement("button");

copyButton.type = "button";
copyButton.textContent = "Copy Code";
copyButton.className = "sm-coupon-copy";

copyButton.addEventListener("click", async function () {

    try {

        await navigator.clipboard.writeText(coupon.code);

        smToast("Coupon code copied!", "success");

    } catch {

        smToast("Unable to copy coupon code.", "error");

    }

});
        // Edit button

        const editButton = document.createElement("button");

        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.className = "sm-coupon-edit";

        editButton.addEventListener("click", function () {

            startEdit(code);

        });


        // Enable / Disable button

        const toggleButton = document.createElement("button");

        toggleButton.type = "button";

        toggleButton.textContent =
            coupon.enabled ? "Disable" : "Enable";

        toggleButton.className = coupon.enabled
            ? "sm-coupon-disable"
            : "sm-coupon-enable";

        toggleButton.addEventListener("click", function () {

            coupons[code].enabled = !coupons[code].enabled;

            saveSmartMobCoupons(coupons);

            renderCoupons();

        });


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.className = "sm-coupon-delete";

        deleteButton.addEventListener("click", async function () {

            const confirmed = await smConfirm(

    "Delete Coupon?",

    "Are you sure you want to delete coupon " + code + "?",

    "Delete Coupon"

);

if (!confirmed) return;

            delete coupons[code];

            saveSmartMobCoupons(coupons);
            smToast("Coupon deleted successfully!", "success");

            if (editingCode === code) {

                resetForm();

            }

            renderCoupons();

        });


        card.querySelector(".sm-coupon-card-actions").append(
    copyButton,
    editButton,
    toggleButton,
    deleteButton
);

        couponList.appendChild(card);

    });

}

    function startEdit(code) {
        const coupon = coupons[code];

        editingCode = code;
        couponCode.value = coupon.code;
        couponCode.disabled = true;
        couponType.value = coupon.type;
        syncCouponType();
        couponDiscount.value = coupon.discount;
        couponMinimum.value = coupon.minimumPurchase;
        couponMaximum.value = coupon.maximumDiscount;
        couponExpiry.value = coupon.expiryDate || "";

        formHeading.textContent = "Edit Coupon";
        saveButton.textContent = "Update Coupon";
        cancelButton.style.display = "inline-block";

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function resetForm() {
        couponForm.reset();
        syncCouponType();
        couponCode.disabled = false;
        couponMinimum.value = 0;
        editingCode = null;

        formHeading.textContent = "Add New Coupon";
        saveButton.textContent = "Add Coupon";
        cancelButton.style.display = "none";
    }

    couponForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const code = couponCode.value.trim().toUpperCase();
        const type = couponType.value;
        const discount = Number(couponDiscount.value);
        const minimum = Number(couponMinimum.value);
        const maximum = Number(couponMaximum.value);

        if (!code || discount <= 0 || minimum < 0) {
            alert("Please enter valid coupon details.");
            return;
        }

        if (type === "percentage" && discount > 100) {
            alert("Percentage discount cannot exceed 100%.");
            return;
        }

        if (type === "percentage" && maximum <= 0) {
            alert("Please enter a maximum discount greater than ₹0.");
            return;
        }

        if (type === "flat" && maximum <= 0) {
            alert("Please enter a maximum discount greater than ₹0.");
            return;
        }

        if (!editingCode && coupons[code]) {
            smToast("This coupon code already exists.", "error");
            return;
        }

        coupons[editingCode || code] = {
            code: editingCode || code,
            type: type,
            discount: discount,
            minimumPurchase: minimum,
            maximumDiscount: maximum,
            expiryDate: couponExpiry.value,
            enabled: editingCode
                ? coupons[editingCode].enabled
                : true
        };

        saveSmartMobCoupons(coupons);
        resetForm();
        renderCoupons();

        smToast("Coupon saved successfully!", "success");
    });

    cancelButton.addEventListener("click", resetForm);

    renderCoupons();
});
