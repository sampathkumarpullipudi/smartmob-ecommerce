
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

    function renderCoupons() {
        couponList.innerHTML = "";

        const codes = Object.keys(coupons);

        if (codes.length === 0) {
            couponList.textContent = "No coupons created yet.";
            return;
        }

        codes.forEach(function (code) {
            const coupon = coupons[code];

            const card = document.createElement("div");
            card.className = "coupon-admin-card";

            const heading = document.createElement("h3");
            heading.textContent = coupon.code;

            const details = document.createElement("p");
            details.textContent =
                (coupon.type === "percentage"
                    ? coupon.discount + "%"
                    : "₹" + coupon.discount) +
                " discount | Minimum purchase: ₹" +
                coupon.minimumPurchase +
                " | Maximum discount: ₹" +
                coupon.maximumDiscount;

            const expiry = document.createElement("p");
            expiry.textContent = coupon.expiryDate
                ? "Expiry: " + coupon.expiryDate
                : "No expiry date";

            const status = document.createElement("p");
            status.textContent = coupon.enabled ? "Enabled" : "Disabled";

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", function () {
                startEdit(code);
            });

            const toggleButton = document.createElement("button");
            toggleButton.type = "button";
            toggleButton.textContent = coupon.enabled ? "Disable" : "Enable";
            toggleButton.addEventListener("click", function () {
                coupons[code].enabled = !coupons[code].enabled;
                saveSmartMobCoupons(coupons);
                renderCoupons();
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", function () {
                if (!confirm("Delete coupon " + code + "?")) return;

                delete coupons[code];
                saveSmartMobCoupons(coupons);

                if (editingCode === code) {
                    resetForm();
                }

                renderCoupons();
            });

            card.append(
                heading,
                details,
                expiry,
                status,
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
            alert("This coupon code already exists.");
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

        alert("Coupon saved successfully!");
    });

    cancelButton.addEventListener("click", resetForm);

    renderCoupons();
});
