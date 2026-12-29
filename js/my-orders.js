
// ======================================
// CUSTOMER ORDER HISTORY
// ======================================

// Safely display customer-entered text
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
/* =========================================
   ORDER TRACKING TIMELINE
========================================= */

function createOrderTracking(status) {

    const stages = [
        "Order Received",
        "Order Confirmed",
        "Shipped",
        "Delivered"
    ];

    const statusIndex = {
        "Pending": 0,
        "Order Placed": 1,
        "Shipped": 2,
        "Delivered": 3
    };


    // Cancelled order

    if (status === "Cancelled") {

        return `

            <div class="sm-tracking-cancelled">

                <div class="sm-tracking-cancel-icon">×</div>

                <div>

                    <h3>Order Cancelled</h3>

                    <p>This order will not be delivered.</p>

                </div>

            </div>

        `;

    }

    if (!Object.hasOwn(statusIndex, status)) {

        return "";

    }

    const currentIndex = statusIndex[status];

    return `

        <div class="sm-order-tracking">

            <h3>Order Tracking</h3>

            <ol class="sm-tracking-timeline">

                ${stages.map((stage, index) => {

                    const completed =
                        index < currentIndex ||
                        status === "Delivered";

                    const current =
                        index === currentIndex;

                    const stageClass = completed
                        ? "completed"
                        : current
                            ? "current"
                            : "waiting";

                    return `

                        <li class="sm-tracking-step ${stageClass}"
                            ${current ? 'aria-current="step"' : ""}>

                            <div class="sm-tracking-circle">

                                ${completed ? "✓" : index + 1}

                            </div>

                            <div class="sm-tracking-info">

                                <strong>${stage}</strong>

                                <p>

                                    ${completed
                                        ? "Completed"
                                        : current
                                            ? "Current status"
                                            : "Awaiting"}

                                </p>

                            </div>

                        </li>

                    `;

                }).join("")}

            </ol>

        </div>

    `;

}

// ======================================
// DISPLAY CUSTOMER ORDERS
// ======================================

function displayMyOrders() {

    const ordersContainer =
        document.getElementById("customer-orders");

    if (!ordersContainer) return;

    let orders = [];

    try {
        orders = JSON.parse(localStorage.getItem("orders")) || [];
    } catch (error) {
        orders = [];
    }

    let loggedInUser = null;

    try {
        loggedInUser = JSON.parse(
            localStorage.getItem("loggedInUser")
        );
    } catch (error) {
        loggedInUser = null;
    }

    if (!loggedInUser) {

        ordersContainer.innerHTML = `
            <h3>Please login to view your orders.</h3>
            <a href="login.html">Login Now</a>
        `;

        return;
    }

    // Show only logged-in customer's orders
    const userOrders = orders.filter(order =>

    (order.accountEmail || order.customer?.email || "")
        .trim().toLowerCase() ===

    loggedInUser.email.trim().toLowerCase()

);

    if (userOrders.length === 0) {

        ordersContainer.innerHTML = `
            <h3>You have not placed any orders yet!</h3>
            <a href="products.html">Start Shopping</a>
        `;

        return;
    }

    ordersContainer.innerHTML = [...userOrders].reverse().map(order => {

        const products = Array.isArray(order.products)
            ? order.products
            : Array.isArray(order.items)
                ? order.items
                : [];

        return `

        <div class="order-card">

            <!-- 1. ORDER ID -->

            <div class="compact-order-header">

                <h2>
                    Order ID: ${escapeHTML(order.orderId)}
                </h2>

                <span class="order-status ${escapeHTML(
                    (order.status || "").toLowerCase().replace(/\s+/g, '-')
                )}">
                    ${escapeHTML(order.status)}
                </span>

            </div>


            <!-- 2. PRODUCTS ORDERED -->

            <div class="customer-ordered-products">

                <h3>Products Ordered</h3>

                ${
                    products.length > 0
                    ?
                    products.map(product => {

                        const quantity =
                            Number(product.quantity) || 1;

                        const price =
                            Number(product.price) || 0;

                        const subtotal =
                            price * quantity;

                        return `

                        <div class="customer-order-product">

                            <img
                                src="${escapeHTML(product.image || '')}"
                                alt="${escapeHTML(product.name || 'Product')}"
                                class="customer-order-product-image">

                            <div class="customer-order-product-info">

                                <h4>
                                    ${escapeHTML(product.name || "Product name unavailable")}
                                </h4>

                                <p>Quantity: ${quantity}</p>

                                <p>
                                    Price: ₹${price.toLocaleString("en-IN")}
                                </p>

                                <p>
                                    Subtotal:
                                    ₹${subtotal.toLocaleString("en-IN")}
                                </p>

                            </div>

                        </div>

                        `;

                    }).join("")
                    :
                    "<p>Product details are not available for this order.</p>"
                }

            </div>


            <!-- 3. DATE, TOTAL AND PAYMENT -->

            <div class="order-summary-information">

                <p>
                    <strong>Date:</strong>
                    ${escapeHTML(order.orderDate)}
                </p>

                <p>
                    <strong>Total:</strong>
                    ₹${Number(order.total || 0).toLocaleString("en-IN")}
                </p>

                <p>
                    <strong>Payment:</strong>
                    ${escapeHTML(order.paymentMethod)}
                </p>

            </div>
            ${createOrderTracking(order.status)}


            <!-- 4. ORDER DETAILS BUTTON -->

            <button
                type="button"
                class="view-order-details-btn"
                data-id="${escapeHTML(order.orderId)}"
                aria-expanded="false">
                Delivery Details ▼
            </button>


            <!-- EXPANDABLE DELIVERY DETAILS -->

            <div class="order-details-content"
                 id="details-${escapeHTML(order.orderId)}"
                 hidden>

                <div class="order-delivery-details">

                    <h3>Delivery Details</h3>

                    <p>
                        <strong>Customer Name:</strong>
                        ${escapeHTML(order.customer?.name || "Not available")}
                    </p>

                    <p>
                        <strong>Email:</strong>
                        ${escapeHTML(order.customer?.email || "Not available")}
                    </p>

                    <p>
                        <strong>Mobile:</strong>
                        ${escapeHTML(order.customer?.phone || "Not available")}
                    </p>

                    <p>
                        <strong>Delivery Address:</strong>
                        ${escapeHTML(order.customer?.address || "Not available")}
                    </p>

                    <p>
                        <strong>City:</strong>
                        ${escapeHTML(order.customer?.city || "Not available")}
                    </p>

                    <p>
                        <strong>PIN Code:</strong>
                        ${escapeHTML(order.customer?.pincode || "Not available")}
                    </p>

                </div>

            </div>
${order.status === "Delivered" ? `

    <button
        type="button"
        class="sm-invoice-btn"
        data-id="${escapeHTML(order.orderId)}">

        Download Invoice ↓

    </button>

` : ""}

            <!-- CANCEL ORDER -->

            ${["Pending", "Order Placed"].includes(order.status) ? `
                <button class="cancel-order-btn"
                        data-id="${escapeHTML(order.orderId)}">
                    Cancel Order
                </button>
            ` : ""}

        </div>

        `;

    }).join("");

}


// ======================================
// ORDER DETAILS AND CANCEL BUTTONS
// ======================================

const ordersContainer =
    document.getElementById("customer-orders");

if (ordersContainer) {

    ordersContainer.addEventListener("click", async function(event) {

        // OPEN OR CLOSE ORDER DETAILS

        const detailsButton = event.target.closest(
            ".view-order-details-btn"
        );

        if (detailsButton) {

            const orderId = detailsButton.dataset.id;

            const details = document.getElementById(
                "details-" + orderId
            );

            if (!details) return;

            const isExpanded = !details.hidden;

            details.hidden = isExpanded;

            detailsButton.setAttribute(
                "aria-expanded",
                String(!isExpanded)
            );

            detailsButton.textContent = isExpanded
                ? "Delivery Details ▼"
                : "Hide Delivery Details ▲";

            return;
        }


        // CANCEL CUSTOMER ORDER

        if (event.target.classList.contains("cancel-order-btn")) {

            const orderId = event.target.dataset.id;

            const confirmed = await smConfirm(

    "Cancel Order?",

    "Are you sure you want to cancel this order?",

    "Cancel Order"

);

if (!confirmed) return;
            let orders = [];

            try {
                orders = JSON.parse(
                    localStorage.getItem("orders")
                ) || [];
            } catch (error) {
                orders = [];
            }

            orders = orders.map(order => {

                if (
                    String(order.orderId) === String(orderId) &&
                    ["Pending", "Order Placed"].includes(order.status)
                ) {
                    return {
                        ...order,
                        status: "Cancelled"
                    };
                }

                return order;

            });

            localStorage.setItem(
                "orders",
                JSON.stringify(orders)
            );

           smToast("Order cancelled successfully!", "success");

            displayMyOrders();

        }

    });

}


// ======================================
// INITIAL DISPLAY
// ======================================

displayMyOrders();


// Refresh order tracking when another tab updates orders

window.addEventListener("storage", function (event) {

    if (event.key === "orders") {

        displayMyOrders();

    }

});
/* =========================================
   STEP 28 - SMARTMOB ORDER INVOICE
========================================= */

function generateOrderInvoice(orderId, invoiceMode = false) {

    let orders;
    let user;

    try {

        orders = JSON.parse(
            localStorage.getItem("orders")
        ) || [];

        user = JSON.parse(
            localStorage.getItem("loggedInUser")
        );

    } catch (error) {

        smToast("Unable to read order information.", "error");

        return;

    }


    if (!user?.email) return;


    // Find the selected customer's order

    const order = orders.find(item =>

    String(item.orderId) === String(orderId) &&

    (item.accountEmail || item.customer?.email || "")
        .trim().toLowerCase() ===

    user.email.trim().toLowerCase()

);

    if (!order) {

        smToast("Order not found.", "error");

        return;

    }
if (order.status !== "Delivered") {

    smToast(
        "Invoice will be available after delivery.",
        "warning"
    );

    return;

}


    const customer = order.customer || {};

    const products = Array.isArray(order.products)
        ? order.products
        : Array.isArray(order.items)
            ? order.items
            : [];


    function money(value) {

        return "₹" + Number(value || 0).toLocaleString("en-IN");

    }


    // Calculate order details

    const subtotal = order.subtotal ?? products.reduce(

        (total, item) => total +
            Number(item.price || 0) *
            Number(item.quantity || 1),

        0

    );

    const discount = Number(order.discount || 0);

    const total = order.total ?? (subtotal - discount);


   // Open invoice using a real website URL

if (!invoiceMode) {

    const invoiceURL = new URL(
        "my-orders.html",
        window.location.href
    );

    invoiceURL.searchParams.set(
        "invoice",
        order.orderId
    );

    const newTab = window.open(
        invoiceURL.href,
        "_blank"
    );

    if (!newTab) {

        smToast(
            "Please allow popups to open your invoice.",
            "warning"
        );

        return;
    }

    newTab.opener = null;

    return;
}

const invoiceWindow = window;

invoiceWindow.document.open();


    invoiceWindow.document.write(`

        <!DOCTYPE html>

        <html lang="en">

        <head>
        <link rel="icon"
      type="image/svg+xml"
      href="${new URL('./favicon.svg', window.location.href).href}">

            <meta charset="UTF-8">
            <link rel="icon"
      type="image/svg+xml"
      href="${new URL('./favicon.svg', window.location.href).href}">

            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">

            <title>
                SmartMob-Invoice-${escapeHTML(order.orderId)}
            </title>

            <style>

                * {
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    background: #f1f5f9;
                    color: #172033;
                    padding: 30px 12px;
                    margin: 0;
                }

                .invoice {
                    max-width: 800px;
                    margin: auto;
                    padding: 35px;
                    background: white;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                }

                .invoice-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 15px;
                    padding-bottom: 20px;
                    border-bottom: 2px solid #2563eb;
                }

                .logo {
    display: flex;
    align-items: center;
    gap: 0;
    font-size: 30px;
    font-weight: 800;
    white-space: nowrap;
}

.invoice-logo-icon {
    width: 40px;
    height: 40px;
    margin-right: 10px;
    flex-shrink: 0;
    object-fit: contain;
}

                .logo span {
                    color: #2563eb;
                }

                .invoice-title {
                    font-size: 18px;
                    font-weight: 600;
                }

                .customer-info {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 24px;
                    margin: 28px 0;
                    overflow-wrap: anywhere;
                }

                .customer-info h3 {
                    font-size: 14px;
                    color: #64748b;
                    margin-bottom: 10px;
                }

                .customer-info p {
                    font-size: 13px;
                    line-height: 1.6;
                    margin: 5px 0;
                }

                .table-wrapper {
                    overflow-x: auto;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th {
                    padding: 12px;
                    background: #f1f5f9;
                    text-align: left;
                    font-size: 13px;
                }

                td {
                    padding: 14px 12px;
                    border-bottom: 1px solid #e2e8f0;
                    font-size: 13px;
                }

                th:last-child,
                td:last-child {
                    text-align: right;
                }

                .invoice-summary {
                    margin: 25px 0 25px auto;
                    max-width: 300px;
                }

                .summary-row {
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    margin: 15px 0;
                    font-size: 14px;
                }

                .discount {
                    color: #15803d;
                }

                .grand-total {
                    border-top: 1px solid #cbd5e1;
                    padding-top: 18px;
                    font-size: 20px;
                    font-weight: 700;
                    color: #2563eb;
                }

                .invoice-footer {
                    text-align: center;
                    border-top: 1px solid #e2e8f0;
                    padding-top: 20px;
                    color: #64748b;
                    font-size: 12px;
                    line-height: 1.6;
                }

                .print-btn {
                    display: block;
                    margin: 25px auto 0;
                    padding: 14px 25px;
                    background: #2563eb;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 600;
                }

                @media (max-width: 600px) {

                    .invoice {
                        padding: 18px;
                    }

                    .customer-info {
                        grid-template-columns: 1fr;
                    }

                    th, td {
                        padding: 9px;
                    }
                }

                @media print {

                    @page {
                        size: A4;
                        margin: 15mm;
                    }

                    body {
                        padding: 0;
                        background: white;
                    }

                    .invoice {
                        max-width: none;
                        padding: 0;
                        border: none;
                        border-radius: 0;
                    }

                    .table-wrapper {
                        overflow: visible;
                    }

                    tr {
                        break-inside: avoid;
                    }

                    .print-btn {
                        display: none;
                    }

                }

            </style>

        </head>

        <body>

            <div class="invoice">

                <div class="invoice-header">

                    <div class="logo">

    <img
        src="${new URL('./favicon.svg', window.location.href).href}"
        alt=""
        class="invoice-logo-icon">

    Smart<span>Mob</span>

</div>

                    <div class="invoice-title">
                        ORDER INVOICE
                    </div>

                </div>


                <div class="customer-info">

                    <div>

                        <h3>Bill To / Delivery Address</h3>

                        <p>
                            <strong>
                                ${escapeHTML(customer.name)}
                            </strong>
                        </p>

                        <p>${escapeHTML(customer.email)}</p>

                        <p>${escapeHTML(customer.phone)}</p>

                        <p>${escapeHTML(customer.address)}</p>

                        <p>
                            ${escapeHTML(customer.city)}
                            - ${escapeHTML(customer.pincode)}
                        </p>

                    </div>

                    <div>

                        <h3>Order Information</h3>

                        <p>
                            <strong>Order ID:</strong>
                            ${escapeHTML(order.orderId)}
                        </p>

                        <p>
                            <strong>Order Date:</strong>
                            ${escapeHTML(order.orderDate)}
                        </p>
                        <p>
    <strong>Delivery Date:</strong>

    ${order.deliveredAt
        ? escapeHTML(
            new Date(order.deliveredAt).toLocaleDateString(
                "en-IN",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            )
        )
        : "Not recorded"}

</p>

                        <p>
                            <strong>Payment Method:</strong>
                            ${escapeHTML(order.paymentMethod)}
                        </p>

                        <p>
                            <strong>Order Status:</strong>
                            ${escapeHTML(order.status)}
                        </p>

                    </div>

                </div>


                <div class="table-wrapper">

                    <table>

                        <thead>

                            <tr>
                                <th>Product</th>
                                <th>Qty</th>
                                <th>Unit Price</th>
                                <th>Amount</th>
                            </tr>

                        </thead>

                        <tbody>

                            ${products.map(item => `

                                <tr>

                                    <td>
                                        ${escapeHTML(item.name)}
                                    </td>

                                    <td>
                                        ${Number(item.quantity || 1)}
                                    </td>

                                    <td>
                                        ${money(item.price)}
                                    </td>

                                    <td>
                                        ${money(
                                            Number(item.price || 0) *
                                            Number(item.quantity || 1)
                                        )}
                                    </td>

                                </tr>

                            `).join("")}

                        </tbody>

                    </table>

                </div>


                <div class="invoice-summary">

                    <div class="summary-row">

                        <span>Subtotal</span>

                        <span>${money(subtotal)}</span>

                    </div>

                    ${discount > 0 ? `

                        <div class="summary-row discount">

                            <span>Discount</span>

                            <span>−${money(discount)}</span>

                        </div>

                    ` : ""}

                    <div class="summary-row grand-total">

                        <span>Total Amount</span>

                        <span>${money(total)}</span>

                    </div>

                </div>


                <div class="invoice-footer">

                    <p>Thank you for shopping with SmartMob.</p>

                    <p>
                        Computer-generated order record.
                        Not a tax invoice or proof of payment.
                    </p>

                </div>

            </div>


            <button class="print-btn"
                    onclick="window.print()">

                Print / Save as PDF

            </button>

        </body>

        </html>

    `);

    invoiceWindow.document.close();

}


// Invoice button click event

document.getElementById("customer-orders")
    ?.addEventListener("click", function (event) {

        const button = event.target.closest(".sm-invoice-btn");

        if (!button) return;

        generateOrderInvoice(button.dataset.id);

    });

    // Open invoice from URL

window.addEventListener("load", function () {

    const invoiceId = new URLSearchParams(
        window.location.search
    ).get("invoice");

    if (invoiceId) {

        generateOrderInvoice(invoiceId, true);

    }

});