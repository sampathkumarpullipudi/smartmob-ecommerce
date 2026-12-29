// SMARTMOB ADMIN ORDER MANAGEMENT

const ordersContainer =
    document.getElementById("admin-orders-list");

const orderSearch =
    document.getElementById("admin-order-search");

const statusFilter =
    document.getElementById("admin-status-filter");

const orderCount =
    document.getElementById("admin-order-count");

const orderMessage =
    document.getElementById("admin-order-message");

const orderStatuses = [
    "Pending",
    "Order Placed",
    "Shipped",
    "Delivered",
    "Cancelled"
];


// Safely display stored information

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}


// Format Indian currency

function formatPrice(value) {

    return "₹" + (Number(value) || 0).toLocaleString("en-IN");

}


// Get saved orders

function getOrders() {

    return JSON.parse(
        localStorage.getItem("orders")
    ) || [];

}


// Display customer orders

function displayAdminOrders() {

    const orders = getOrders();

    const search = orderSearch.value.trim().toLowerCase();
    const status = statusFilter.value;

    const filteredOrders = orders.filter(order => {

        const customer = order.customer || {};

        const searchableText = [
            order.orderId,
            customer.name,
            customer.email,
            customer.phone
        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(search);

        const matchesStatus =
            status === "all" || order.status === status;

        return matchesSearch && matchesStatus;

    });

    orderCount.textContent =
        `${filteredOrders.length} of ${orders.length} orders`;


    // Empty state

    if (filteredOrders.length === 0) {

        ordersContainer.innerHTML = `
            <div class="sm-admin-orders-empty">

                <h2>No orders found</h2>

                <p>
                    ${orders.length === 0
                        ? "Customer orders will appear here."
                        : "Try changing your search or filters."}
                </p>

            </div>
        `;

        return;
    }


    ordersContainer.innerHTML =
        [...filteredOrders].reverse().map(order => {

            const customer = order.customer || {};

            const products =
                order.items || order.products || [];

            const statusClass = orderStatuses.includes(order.status)
                ? order.status.toLowerCase().replaceAll(" ", "-")
                : "unknown";

            return `

            <article class="admin-order-card">

                <!-- Order Header -->

                <div class="sm-admin-order-top">

                    <div>

                        <h2>
                            #${escapeHTML(order.orderId)}
                        </h2>

                        <p>
                            ${escapeHTML(order.orderDate || "Date unavailable")}
                        </p>

                    </div>

                    <div class="sm-admin-status ${statusClass}">
                        ${escapeHTML(order.status || "Unknown")}
                    </div>

                </div>
<details class="sm-admin-order-details">

    <summary>
        <span class="sm-order-details-show">
            View Order Details
        </span>

        <span class="sm-order-details-hide">
            Hide Order Details
        </span>
    </summary>

                <!-- Customer Information -->

                <div class="sm-admin-customer-grid">

                    <div class="sm-admin-customer-info">

                        <h3>Customer Details</h3>

                        <strong>
                            ${escapeHTML(customer.name)}
                        </strong>

                        <p>${escapeHTML(customer.email)}</p>

                        <p>${escapeHTML(customer.phone)}</p>

                    </div>

                    <div class="sm-admin-customer-info">

                        <h3>Delivery Address</h3>

                        <p>${escapeHTML(customer.address)}</p>

                        <p>
                            ${escapeHTML(customer.city)}
                            - ${escapeHTML(customer.pincode)}
                        </p>

                        <p>
                            <strong>Payment:</strong>
                            ${escapeHTML(order.paymentMethod || "Not specified")}
                        </p>

                    </div>

                </div>


                <!-- Ordered Products -->

                <div class="admin-ordered-products">

                    <h3>Ordered Products (${products.length})</h3>

                    ${products.length ? products.map(product => {

                        const quantity =
                            Number(product.quantity) || 1;

                        const price =
                            Number(product.price) || 0;

                        return `

                            <div class="admin-ordered-product">

                                <img
                                    src="${escapeHTML(product.image || "")}"
                                    alt="${escapeHTML(product.name || "Product")}"
                                    class="admin-order-product-image">

                                <div class="admin-order-product-details">

                                    <h4>${escapeHTML(product.name)}</h4>

                                    <p>Quantity: ${quantity}</p>

                                    <p>Unit Price: ${formatPrice(price)}</p>

                                    <div class="sm-admin-item-price">
                                        ${formatPrice(price * quantity)}
                                    </div>

                                </div>

                            </div>

                        `;

                    }).join("") : "<p>No product details available.</p>"}

                </div>
</details>

                <!-- Order Footer -->

                <div class="sm-admin-order-bottom">

                    <div>

                        <p>Total Amount</p>

                        <div class="sm-admin-order-total">
                            ${formatPrice(order.total)}
                        </div>

                        ${Number(order.discount) > 0
                            ? `<p>Discount: ${formatPrice(order.discount)}</p>`
                            : ""}

                    </div>

                    <div class="sm-admin-status-control">

                        <label>

                            Update Order Status

                            <select class="order-status-select"
                                    data-id="${escapeHTML(order.orderId)}">

                                ${!orderStatuses.includes(order.status)
                                    ? '<option value="" selected disabled>Select Status</option>'
                                    : ""}

                                ${orderStatuses.map(status => `

                                    <option value="${status}"
                                        ${order.status === status ? "selected" : ""}>

                                        ${status}

                                    </option>

                                `).join("")}

                            </select>

                        </label>

                    </div>

                </div>

            </article>

            `;

        }).join("");

}


// Search and filter

orderSearch.addEventListener("input", displayAdminOrders);

statusFilter.addEventListener("change", displayAdminOrders);


document.getElementById("admin-clear-filters")
    .addEventListener("click", function() {

        orderSearch.value = "";
        statusFilter.value = "all";

        displayAdminOrders();

    });


// Update order status

let messageTimer;

ordersContainer.addEventListener("change", function(event) {

    if (!event.target.classList.contains("order-status-select")) {
        return;
    }

    const orderId = event.target.dataset.id;
    const newStatus = event.target.value;

    if (!orderStatuses.includes(newStatus)) return;

    const orders = getOrders().map(order => {

        if (String(order.orderId) === String(orderId)) {

            return {
    ...order,

    status: newStatus,

    deliveredAt: newStatus === "Delivered"

        ? (
            order.status === "Delivered"
                ? order.deliveredAt || null
                : new Date().toISOString()
        )

        : null
};

        }

        return order;

    });

    localStorage.setItem("orders", JSON.stringify(orders));

    displayAdminOrders();

    orderMessage.textContent =
        `Order #${orderId} updated to ${newStatus}.`;

    orderMessage.classList.add("show");

    clearTimeout(messageTimer);

    messageTimer = setTimeout(() => {

        orderMessage.classList.remove("show");
        orderMessage.textContent = "";

    }, 3500);

});


displayAdminOrders();

/* CUSTOM ADMIN ORDER DROPDOWNS */

(function () {

    function createDropdown(select) {

        if (select.dataset.customDropdown) return;

        select.dataset.customDropdown = "true";

        const label = select.closest("label");

        if (label) {

            const title = document.createElement("div");
            title.className = "sm-admin-status-label";
            title.textContent = "Update Order Status";

            label.after(select);
            label.replaceWith(title);

        }

        const dropdown = document.createElement("details");
        dropdown.className = "sm-admin-dropdown";

        const trigger = document.createElement("summary");
        trigger.className = "sm-admin-dropdown-trigger";

        const selectedText = document.createElement("span");

        trigger.appendChild(selectedText);

        const arrow = document.createElement("span");
        arrow.className = "sm-admin-dropdown-arrow";

        trigger.appendChild(arrow);

        const menu = document.createElement("div");
        menu.className = "sm-admin-dropdown-menu";

        dropdown.append(trigger, menu);

        select.after(dropdown);
        select.hidden = true;


        function syncDropdown() {

            selectedText.textContent =
                select.selectedOptions[0]?.textContent.trim()
                || "Select Status";

            trigger.setAttribute(
                "aria-label",
                (select.id === "admin-status-filter"
                    ? "Filter by status: "
                    : "Update order status: ")
                + selectedText.textContent
            );

            menu.querySelectorAll("button").forEach(button => {

                const selected = button.dataset.value === select.value;

                button.classList.toggle("is-selected", selected);

                button.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

            });

        }


        Array.from(select.options).forEach(option => {

            if (option.disabled) return;

            const button = document.createElement("button");

            button.type = "button";
            button.className = "sm-admin-dropdown-option";
            button.dataset.value = option.value;

            const dot = document.createElement("span");

            dot.className = "sm-admin-dropdown-dot " +
                option.value.toLowerCase().replaceAll(" ", "-");

            const name = document.createElement("span");
            name.textContent = option.textContent.trim();

            const check = document.createElement("span");
            check.className = "sm-admin-dropdown-check";
            check.textContent = "✓";

            button.append(dot, name, check);

            button.addEventListener("click", function () {

                select.value = option.value;

                syncDropdown();

                dropdown.open = false;

                trigger.focus();

                select.dispatchEvent(
                    new Event("change", { bubbles: true })
                );

            });

            menu.appendChild(button);

        });

        select.addEventListener("change", syncDropdown);


        document.getElementById("admin-clear-filters")
            .addEventListener("click", function () {

                if (select.isConnected) {
                    syncDropdown();
                }

            });


        dropdown.addEventListener("toggle", function () {

            if (dropdown.open) {

                document.querySelectorAll(".sm-admin-dropdown[open]")
                    .forEach(other => {

                        if (other !== dropdown) {
                            other.open = false;
                        }

                    });

            }

        });

        syncDropdown();

    }


    function initializeDropdowns() {

        document.querySelectorAll(
            "#admin-status-filter, .order-status-select"
        ).forEach(createDropdown);

    }


    document.addEventListener("click", function (event) {

        document.querySelectorAll(".sm-admin-dropdown[open]")
            .forEach(dropdown => {

                if (!dropdown.contains(event.target)) {
                    dropdown.open = false;
                }

            });

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            document.querySelectorAll(".sm-admin-dropdown[open]")
                .forEach(dropdown => {

                    dropdown.open = false;

                    dropdown.querySelector("summary").focus();

                });

        }

    });


    // Recreate dropdowns whenever orders are rendered

    const observer = new MutationObserver(initializeDropdowns);

    observer.observe(
        document.getElementById("admin-orders-list"),
        {
            childList: true,
            subtree: true
        }
    );

    initializeDropdowns();

})();
// Create Export CSV Button

const exportTools = document.createElement("div");

exportTools.className = "sm-admin-export-tools";

const exportButton = document.createElement("button");

exportButton.type = "button";
exportButton.id = "admin-export-orders";
exportButton.textContent = "↓ Export CSV";

exportTools.appendChild(exportButton);

orderCount.insertAdjacentElement("afterend", exportTools);

exportTools.prepend(orderCount);

// EXPORT CUSTOMER ORDERS TO CSV

document.getElementById("admin-export-orders")
    .addEventListener("click", function () {

        const orders = getOrders();

        if (orders.length === 0) {

            smToast("No orders available to export.", "error");

            return;
        }

        function csvCell(value) {

            let text = String(value ?? "");

            // Prevent spreadsheet formula execution
            if (/^[\s]*[=+@-]|^[\t\r\n]/.test(text)) {
                text = "'" + text;
            }

            return '"' + text.replace(/"/g, '""') + '"';
        }

        const rows = [
            [
                "Order ID",
                "Order Date",
                "Customer Name",
                "Products",
                "Subtotal",
                "Discount",
                "Total Amount (INR)",
                "Payment Method",
                "Order Status",
                "Delivery Date"
            ]
        ];

        orders.forEach(order => {

            const customer = order.customer || {};

            const products = (
                order.items || order.products || []
            ).map(product =>
                `${product.name} x ${product.quantity || 1}`
            ).join("; ");

            rows.push([
                order.orderId,
                order.orderDate,
                customer.name,
                products,
                order.subtotal,
                order.discount || 0,
                order.total,
                order.paymentMethod,
                order.status,
                order.deliveredAt
                    ? new Date(order.deliveredAt)
                        .toLocaleDateString("en-IN")
                    : ""
            ]);

        });

        const csvContent = rows
            .map(row => row.map(csvCell).join(","))
            .join("\r\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download =
            "SmartMob-Orders-" +
            new Date().toISOString().slice(0, 10) +
            ".csv";

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        smToast("Orders exported successfully!", "success");

    });