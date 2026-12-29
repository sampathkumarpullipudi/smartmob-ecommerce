
/* SMARTMOB - MULTIPLE PRODUCT WHATSAPP SUPPORT */

document.addEventListener("DOMContentLoaded", function () {
    const orderSelect = document.getElementById("support-order");
    const productList = document.getElementById("support-product-list");
    const productToggle = document.getElementById("support-product-toggle");
    const issueInput = document.getElementById("support-issue");
    const whatsappLink = document.getElementById("whatsapp-support-link");

    if (!orderSelect || !productList || !productToggle || !issueInput || !whatsappLink) {
    return;
}
// Open and close the product selection dropdown
productToggle.addEventListener("click", function () {
    const isHidden = productList.hidden;

    productList.hidden = !isHidden;

    productToggle.textContent = isHidden
        ? "Hide Products ▲"
        : "Choose Products ▼";

    productToggle.setAttribute("aria-expanded", String(isHidden));
});

    let orders = [];
    let loggedInUser = null;

    try {
        orders = JSON.parse(localStorage.getItem("orders")) || [];
        loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    } catch (error) {
        orders = [];
        loggedInUser = null;
    }

    if (!loggedInUser || !loggedInUser.email) {
        whatsappLink.disabled = true;
        orderSelect.innerHTML =
            '<option value="">Please login to view your orders</option>';
        return;
    }

    // Get only this customer's orders
    const userOrders = orders.filter(order =>

    (order.accountEmail || order.customer?.email || "")
        .trim().toLowerCase() ===

    loggedInUser.email.trim().toLowerCase()

);

    if (userOrders.length === 0) {
        whatsappLink.disabled = true;
        orderSelect.innerHTML =
            '<option value="">No orders found</option>';
        return;
    }

    // Load orders
    // Load orders

userOrders.forEach((order, index) => {

    const option = document.createElement("option");

    option.value = index;

    option.textContent =
        `${order.orderId || "Order"} - ${order.orderDate || ""}`;

    orderSelect.appendChild(option);

});

    // Load multiple product checkboxes
    orderSelect.addEventListener("change", function () {
    productList.innerHTML = "";
    productList.hidden = true;
    productToggle.textContent = "Choose Products ▼";
    productToggle.setAttribute("aria-expanded", "false");

        const selectedOrder = userOrders[Number(orderSelect.value)];
        const orderDateHint =
    document.getElementById("support-order-date");

if (orderDateHint) {

    orderDateHint.textContent =
        orderSelect.value !== "" && selectedOrder?.orderDate
            ? "Order placed: " + selectedOrder.orderDate
            : "";

}

        if (!selectedOrder || orderSelect.value === "") {
            productList.innerHTML = "<p>Please select an order first.</p>";
            return;
        }

        const products = Array.isArray(selectedOrder.products)
            ? selectedOrder.products
            : Array.isArray(selectedOrder.items)
                ? selectedOrder.items
                : [];

        if (products.length === 0) {
            productList.innerHTML =
                "<p>No product details found for this order.</p>";
            return;
        }

        products.forEach((product, index) => {
    const label = document.createElement("label");
    label.className = "support-product-option";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "support-product-checkbox";
    checkbox.value = index;

    const name = document.createElement("span");
    const purchasedQty = Math.max(1, Number(product.quantity) || 1);

    name.textContent =
        `${product.name || "Product"} (Ordered: ${purchasedQty})`;

    const quantitySelect = document.createElement("select");
    quantitySelect.className = "support-issue-quantity";
    quantitySelect.disabled = true;

    for (let qty = 1; qty <= purchasedQty; qty++) {
        const option = document.createElement("option");
        option.value = qty;
        option.textContent = qty;
        quantitySelect.appendChild(option);
    }

    checkbox.addEventListener("change", function () {
        quantitySelect.disabled = !checkbox.checked;
    });

    label.appendChild(checkbox);
    label.appendChild(name);
    label.appendChild(quantitySelect);

    productList.appendChild(label);
});
    });

    // Open WhatsApp with order and selected product details
    whatsappLink.addEventListener("click", function (event) {
        event.preventDefault();

        if (orderSelect.value === "") {
            alert("Please select your order.");
            return;
        }

        const order = userOrders[Number(orderSelect.value)];

        const products = Array.isArray(order.products)
            ? order.products
            : Array.isArray(order.items)
                ? order.items
                : [];

        const selectedCheckboxes = productList.querySelectorAll(
            ".support-product-checkbox:checked"
        );

        if (selectedCheckboxes.length === 0) {
            alert("Please select at least one product.");
            return;
        }

        const selectedProducts = Array.from(selectedCheckboxes)
    .map(checkbox => {

        const product = products[Number(checkbox.value)];

        if (!product) return null;

        const quantitySelect = checkbox
            .closest(".support-product-option")
            ?.querySelector(".support-issue-quantity");

        return {
            ...product,
            quantity: Number(quantitySelect?.value) || 1
        };

    })
    .filter(Boolean);

        const issue = issueInput.value.trim();

        if (!issue) {
            alert("Please describe your problem.");
            issueInput.focus();
            return;
        }

        const productDetails = selectedProducts.map((product, index) => {
            return `${index + 1}. ${product.name || "Product"}
Quantity: ${Number(product.quantity) || 1}
Price: ₹${Number(product.price || 0).toLocaleString("en-IN")}`;
        }).join("\n\n");

        const message =
`Hello SmartMob! I need help with my order.

Customer: ${order.customer?.name || loggedInUser.fullName || loggedInUser.name || loggedInUser.username || "Customer"}  
Order ID: ${order.orderId || "Not available"}
Order Date: ${order.orderDate || "Not available"}
Order Status: ${order.status || "Not available"}

Products with problems:
${productDetails}

Problem:
${issue}

Please help me resolve this issue.`;

        const whatsappURL =
            "https://wa.me/918919176160?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    });
});

// =========================================
// SMARTMOB CUSTOM ORDER DROPDOWN
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const select =
        document.getElementById("support-order");

    const button =
        document.getElementById("support-order-button");

    const menu =
        document.getElementById("support-order-menu");

    const selectedText =
        document.getElementById("support-order-selected");

    const dropdown =
        document.querySelector(".sm-order-dropdown");

    if (!select || !button || !menu ||
        !selectedText || !dropdown) return;

    // Close dropdown

    function closeDropdown() {

        menu.hidden = true;

        button.setAttribute(
            "aria-expanded", "false"
        );

    }

    // Display selected order

    function updateSelectedOrder() {

        const option =
            select.options[select.selectedIndex];

        selectedText.textContent = option
            ? option.textContent.split(" - ")[0]
            : "Choose an order";

    }

    // Create custom options

    function renderOptions() {

        menu.innerHTML = "";

        Array.from(select.options).forEach(option => {

            const item = document.createElement("button");

            item.type = "button";

            item.className = "sm-order-option";

            const parts = option.textContent.split(" - ");

            const title = document.createElement("span");

            title.className = "sm-order-option-title";

            title.textContent = parts[0];

            item.appendChild(title);

            // Order date on separate line

            if (parts.length > 1) {

                const date = document.createElement("span");

                date.className = "sm-order-option-date";

                date.textContent =
                    parts.slice(1).join(" - ");

                item.appendChild(date);

            }

            const isSelected =
                option.value === select.value;

            item.classList.toggle(
                "is-selected", isSelected
            );

            item.setAttribute(
                "aria-pressed", String(isSelected)
            );

            // Select order

            item.addEventListener("click", function () {

                select.value = option.value;

                select.dispatchEvent(
                    new Event("change", {
                        bubbles: true
                    })
                );

                updateSelectedOrder();

                renderOptions();

                closeDropdown();

                button.focus();

            });

            menu.appendChild(item);

        });

    }

    // Open and close dropdown

    button.addEventListener("click", function () {

        if (menu.hidden) {

            renderOptions();

            menu.hidden = false;

            button.setAttribute(
                "aria-expanded", "true"
            );

        } else {

            closeDropdown();

        }

    });

    // Close when clicking outside

    document.addEventListener("click", function (event) {

        if (!dropdown.contains(event.target)) {

            closeDropdown();

        }

    });

    // Close using Escape

    dropdown.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeDropdown();

            button.focus();

        }

    });

    // Initial display

    updateSelectedOrder();

    renderOptions();

    button.disabled = !Array.from(select.options)
        .some(option => option.value !== "");

});