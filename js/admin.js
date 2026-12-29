
// ======================================
// STEP 9: ADMIN DASHBOARD
// ======================================

// Get HTML elements

const productForm = document.getElementById("product-form");
// Product specification form elements
const specificationsContainer =
    document.getElementById("product-specifications");


const specificationFields = {
    "Mobiles": [
        ["display", "Display"],
        ["processor", "Processor"],
        ["ram", "RAM"],
        ["storage", "Storage"],
        ["battery", "Battery"],
        ["camera", "Camera"]
    ],

    "Earbuds": [
        ["driver", "Driver Size"],
        ["bluetooth", "Bluetooth Version"],
        ["battery", "Battery Life"],
        ["anc", "ANC"],
        ["microphone", "Microphone"],
        ["water", "Water Resistance"],
        ["charging", "Charging Type"]
    ],

    "Headphones": [
        ["driver", "Driver Size"],
        ["bluetooth", "Bluetooth Version"],
        ["battery", "Battery Life"],
        ["noise", "Noise Cancellation"],
        ["microphone", "Microphone"]
    ],

    "Chargers": [
        ["wattage", "Output Wattage"],
        ["ports", "Number of Ports"],
        ["input", "Input Voltage"],
        ["output", "Output Voltage"],
        ["charging", "Fast Charging Technology"],
        ["compatibility", "Compatibility"]
    ],

    "Power Banks": [
        ["capacity", "Capacity (mAh)"],
        ["wattage", "Output Wattage"],
        ["ports", "Output Ports"],
        ["input", "Input Type"],
        ["charging", "Fast Charging"],
        ["weight", "Weight"]
    ],

    "Mobile Accessories": [
        ["type", "Accessory Type"],
        ["material", "Material"],
        ["compatibility", "Compatibility"],
        ["dimensions", "Dimensions"],
        ["features", "Features"]
    ],

    "Smartwatches": [
        ["display", "Display"],
        ["battery", "Battery Life"],
        ["sensors", "Health Sensors"],
        ["water", "Water Resistance"],
        ["features", "Additional Features"]
    ],

    "Speakers": [
        ["power", "Output Power"],
        ["driver", "Driver Size"],
        ["bluetooth", "Bluetooth Version"],
        ["battery", "Battery Life"],
        ["water", "Water Resistance"]
    ]
};

// Generate specification inputs based on selected category

const categorySelect = document.getElementById("mobile-category");

const specificationInputs =
    document.getElementById("specification-inputs");

function displaySpecificationFields(category, savedSpecs = {}) {

    const fields = specificationFields[category] || [];

    specificationInputs.innerHTML = fields.map(([key, label]) => `

        <div class="sm-admin-field">

            <label for="spec-${key}">${label}</label>

            <input
                type="text"
                id="spec-${key}"
                data-spec-key="${key}"
                placeholder="Enter ${label}"
                value="${escapeHTML(savedSpecs[key] || "")}">

        </div>

    `).join("");

}

categorySelect.addEventListener("change", function() {

    displaySpecificationFields(this.value);

});

// Display fields for the initially selected category
displaySpecificationFields(categorySelect.value);
const adminProductList =
    document.getElementById("admin-product-list");

const formHeading =
    document.getElementById("form-heading");

const saveButton =
    document.getElementById("save-button");

const cancelButton =
    document.getElementById("cancel-edit");


// Get products from LocalStorage

function getProducts() {

    return getSmartMobProducts();

}


// Save products

function saveProducts(products) {

    localStorage.setItem(
        "mobiles",
        JSON.stringify(products)
    );

}


// Safely display text in HTML

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}


// Display all products

function displayAdminProducts() {

    const allProducts = getProducts();

const searchValue = (
    document.getElementById("admin-product-search")?.value || ""
).trim().toLowerCase();

const products = allProducts.filter(product =>

    [
        product.name,
        product.brand,
        product.category || "Mobiles"
    ].some(value =>
        String(value || "").toLowerCase().includes(searchValue)
    )

);

const productCount =
    document.getElementById("admin-product-count");

if (productCount) {

    productCount.textContent =
        products.length + " of " +
        allProducts.length + " products";

}

    if (products.length === 0) {

        adminProductList.innerHTML =
            "<h3>No matching products found.</h3>";

        return;

    }

    adminProductList.innerHTML = products.map(product => `

        <div class="admin-product-card">

            <img src="${escapeHTML(product.image)}"
                 alt="${escapeHTML(product.name)}">

            <div class="admin-product-details">

                <h3>${escapeHTML(product.name)}</h3>

                <p>Brand: ${escapeHTML(product.brand)}</p>

                <p class="sm-admin-price">
    ₹${product.price.toLocaleString("en-IN")}
</p>
<p>${escapeHTML(product.category || "Mobiles")}</p>

                <button class="edit-btn" data-id="${product.id}">
                    Edit
                </button>

                <button class="delete-btn" data-id="${product.id}">
                    Delete
                </button>

            </div>

        </div>

    `).join("");

}


// Add or update product


// ==========================================
// ADD OR UPDATE PRODUCT
// ==========================================


productForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let products = getProducts();

    const name =
        document.getElementById("mobile-name").value.trim();

    const brand =
        document.getElementById("mobile-brand").value.trim();

    const category =
        document.getElementById("mobile-category").value;

    const price =
        Number(document.getElementById("mobile-price").value);

    const oldPrice =
        Number(document.getElementById("mobile-old-price").value);

    const image =
        document.getElementById("mobile-image").value.trim();
        const images = document
    .getElementById("mobile-extra-images")
    .value
    .split(/\r?\n/)
    .map(url => url.trim())
    .filter(url => url && url !== image);

const uniqueImages = [...new Set(images)];

    if (!name || !brand || !category || !image ||
        price <= 0 || oldPrice <= 0) {

        alert("Please enter valid product details!");
        return;
    }

    // Collect technical specifications
    const specifications = {};

    specificationInputs
        .querySelectorAll("[data-spec-key]")
        .forEach(input => {

            const value = input.value.trim();

            if (value) {
                specifications[input.dataset.specKey] = value;
            }

        });

    const editingId = productForm.dataset.editingId;

    if (editingId) {

        // Update existing product
        products = products.map(product => {

            if (product.id === Number(editingId)) {

                return {
                    ...product,
                    name,
                    brand,
                    category,
                    price,
                    oldPrice,
                    specifications,
                    discount: oldPrice > price
                        ? Math.round((oldPrice - price) / oldPrice * 100) + "%"
                        : "0%",
                    image,
images: uniqueImages
                };

            }

            return product;

        });

       

    } else {

        // Add new product
        const newProduct = {

            id: Date.now(),
            name,
            brand,
            category,
            price,
            oldPrice,
            specifications,
            discount: oldPrice > price
                ? Math.round((oldPrice - price) / oldPrice * 100) + "%"
                : "0%",
            image,
images: uniqueImages

        };

        products.push(newProduct);

        

    }

    // Save products
    saveProducts(products);
    smToast(
    editingId
        ? "Product updated successfully!"
        : "New product added successfully!",
    "success"
);

    // Reset form
    productForm.reset();

    displaySpecificationFields(categorySelect.value);

    delete productForm.dataset.editingId;

    formHeading.textContent = "Add New Mobile";

    saveButton.textContent = "Add Mobile";

    cancelButton.style.display = "none";

    displayAdminProducts();

});



// Edit and delete products

adminProductList.addEventListener("click", async function(event) {

    const id = Number(event.target.dataset.id);

    if (event.target.classList.contains("delete-btn")) {

        const confirmed = await smConfirm(

    "Delete Product?",

    "Are you sure you want to delete this product? This action cannot be undone.",

    "Delete Product"

);

if (!confirmed) return;

        let products = getProducts();

        products = products.filter(
            product => product.id !== id
        );

        saveProducts(products);

        displayAdminProducts();

        smToast("Product deleted successfully!", "success");

    }


    if (event.target.classList.contains("edit-btn")) {

        const products = getProducts();

        const product = products.find(
            item => item.id === id
        );

        if (!product) return;

        document.getElementById("mobile-name").value = product.name;

        document.getElementById("mobile-brand").value = product.brand;
        document.getElementById("mobile-category").value = product.category || "Mobiles";
        displaySpecificationFields(
    product.category || "Mobiles",
    product.specifications || {}
);

        document.getElementById("mobile-price").value = product.price;

        document.getElementById("mobile-old-price").value = product.oldPrice;

        document.getElementById("mobile-image").value = product.image;
        document.getElementById("mobile-extra-images").value =
    Array.isArray(product.images)
        ? product.images.join("\n")
        : "";

        productForm.dataset.editingId = product.id;
        refreshAdminImagePreviews();

        formHeading.textContent = "Edit Mobile";

        saveButton.textContent = "Update Mobile";

        cancelButton.style.display = "inline-block";

        document.getElementById("add-product-section")
    .scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    }

});


// Cancel editing

cancelButton.addEventListener("click", function() {

    productForm.reset();

    delete productForm.dataset.editingId;

    formHeading.textContent = "Add New Mobile";

    saveButton.textContent = "Add Mobile";

    cancelButton.style.display = "none";

});


// Initial display

displayAdminProducts();

const adminLogout = document.getElementById("admin-logout");

if (adminLogout) {
    adminLogout.addEventListener("click", function(event) {
        event.preventDefault();

        localStorage.removeItem("adminLoggedIn");

        alert("Admin logged out successfully!");

        window.location.href = "admin-login.html";
    });
}

// ======================================
// CUSTOM SALES DATE RANGE VISIBILITY
// ======================================

const salesPeriod = document.getElementById("sales-period");
const customDateRange = document.getElementById("custom-date-range");

if (salesPeriod && customDateRange) {

    salesPeriod.addEventListener("change", function() {

        if (this.value === "custom") {
            customDateRange.style.display = "flex";
        } else {
            customDateRange.style.display = "none";
        }

    });

}


// ======================================
// ADMIN SALES STATISTICS
// ======================================

const totalRevenueElement =
    document.getElementById("total-revenue");

const totalOrdersElement =
    document.getElementById("total-orders");

const pendingOrdersElement =
    document.getElementById("pending-orders");

const deliveredOrdersElement =
    document.getElementById("delivered-orders");

const cancelledOrdersElement =
    document.getElementById("cancelled-orders");

const fromDateInput =
    document.getElementById("sales-from-date");

const toDateInput =
    document.getElementById("sales-to-date");

const applyDateButton =
    document.getElementById("apply-date-filter");


// Get orders safely
function getAdminOrders() {

    try {
        const orders = JSON.parse(
            localStorage.getItem("orders")
        );

        return Array.isArray(orders) ? orders : [];

    } catch (error) {
        return [];
    }

}


// Get local date at midnight
function getLocalDate(date) {

    return new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

}


// Filter orders according to selected period
function getFilteredOrders() {

    const orders = getAdminOrders();

    const period = salesPeriod
        ? salesPeriod.value
        : "all";

    if (period === "all") {
        return orders;
    }

    const today = getLocalDate(new Date());

    let startDate;
    let endDate = new Date(today);

    if (period === "today") {

        startDate = new Date(today);

    } else if (period === "7days") {

        startDate = new Date(today);
        startDate.setDate(today.getDate() - 6);

    } else if (period === "30days") {

        startDate = new Date(today);
        startDate.setDate(today.getDate() - 29);

    } else if (period === "month") {

        startDate = new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );

    } else if (period === "year") {

        startDate = new Date(
            today.getFullYear(),
            0,
            1
        );

    } else if (period === "custom") {

        if (!fromDateInput.value || !toDateInput.value) {
            return null;
        }

        startDate = new Date(
            fromDateInput.value + "T00:00:00"
        );

        endDate = new Date(
            toDateInput.value + "T00:00:00"
        );

        if (startDate > endDate) {
            alert("From Date cannot be after To Date!");
            return null;
        }

    } else {

        return orders;

    }

    return orders.filter(order => {

        const orderDate = new Date(
    order.orderDateISO || order.orderDate
);

        if (isNaN(orderDate.getTime())) {
            return false;
        }

        const date = getLocalDate(orderDate);

        return date >= startDate && date <= endDate;

    });

}


// ======================================
// UPDATE DASHBOARD STATISTICS
// ======================================

function updateSalesStatistics() {

    if (!totalRevenueElement) return;

    const filteredOrders = getFilteredOrders();

    if (filteredOrders === null) {
        return;
    }
    const filterMessage =
    document.getElementById("sales-filter-message");

if (filterMessage) {

    filterMessage.textContent =
        filteredOrders.length === 0
            ? "No orders found for the selected period."
            : "";

}

    let revenue = 0;
    let pending = 0;
    let delivered = 0;
    let cancelled = 0;

    filteredOrders.forEach(order => {

        const status = (order.status || "").toLowerCase();

        // Revenue excludes cancelled orders
        if (status !== "cancelled") {
            revenue += Number(order.total) || 0;
        }

        if (
    status === "pending" ||
    status === "order placed" ||
    status === "shipped"
) {
    pending++;
}

        if (status === "delivered") {
            delivered++;
        }

        if (status === "cancelled") {
            cancelled++;
        }

    });

    totalRevenueElement.textContent =
        "₹" + revenue.toLocaleString("en-IN");

    totalOrdersElement.textContent =
        filteredOrders.length;

    pendingOrdersElement.textContent = pending;

    deliveredOrdersElement.textContent = delivered;

    cancelledOrdersElement.textContent = cancelled;
    const chartContent =
    document.getElementById("sales-chart-content");

if (chartContent && !chartContent.hidden) {
    drawSalesRevenueChart();
}
    displayBestSellingMobiles();

}


// ======================================
// APPLY CUSTOM DATE FILTER
// ======================================

if (applyDateButton) {

    applyDateButton.addEventListener("click", function() {

        if (!fromDateInput.value || !toDateInput.value) {

            alert("Please select both From Date and To Date.");

            return;

        }

        if (fromDateInput.value > toDateInput.value) {

            alert("From Date cannot be after To Date!");

            return;

        }

        updateSalesStatistics();

    });

}


// Update statistics when period changes

if (salesPeriod) {

    salesPeriod.addEventListener("change", function() {

        if (this.value !== "custom") {
            updateSalesStatistics();
        }

    });

}


// Initial statistics display

updateSalesStatistics();

// ======================================
// BEST SELLING MOBILES
// ======================================

function displayBestSellingMobiles() {

    const bestSellingList = document.getElementById(
        "best-selling-list"
    );

    if (!bestSellingList) return;

    const orders = getFilteredOrders();

    if (orders === null) return;

    const sales = {};

    orders.forEach(order => {

        if (order.status === "Cancelled") return;

        (order.products || []).forEach(product => {

            const name = product.name;

            if (!sales[name]) {

                sales[name] = {
                    name: name,
                    image: product.image,
                    quantity: 0
                };

            }

            sales[name].quantity += Number(product.quantity) || 0;

        });

    });

    const bestSelling = Object.values(sales)
        .sort((a, b) => b.quantity - a.quantity);

    if (bestSelling.length === 0) {

        bestSellingList.innerHTML =
            "<p>No sales available for this period.</p>";

        return;

    }

    bestSellingList.innerHTML = bestSelling.map((product, index) => `

        <div class="best-selling-card">

            <img src="${escapeHTML(product.image)}"
                 alt="${escapeHTML(product.name)}">

            <div>

                <h3>${index + 1}. ${escapeHTML(product.name)}</h3>

                <p>Units Sold: ${product.quantity}</p>

            </div>

        </div>

    `).join("");

}


// Initial display
displayBestSellingMobiles();

// ======================================
// SALES REVENUE CHART
// ======================================

function drawSalesRevenueChart() {

    const canvas = document.getElementById("sales-chart");

    if (!canvas || canvas.clientWidth === 0) return;

    const orders = getFilteredOrders();

    if (orders === null) return;

    // Calculate revenue for each date
    const dailySales = {};

    orders.forEach(order => {

        if ((order.status || "").toLowerCase() === "cancelled") {
            return;
        }

        const orderDate = new Date(
    order.orderDateISO || order.orderDate
);

        if (isNaN(orderDate.getTime())) return;

        const dateKey = [
            orderDate.getFullYear(),
            String(orderDate.getMonth() + 1).padStart(2, "0"),
            String(orderDate.getDate()).padStart(2, "0")
        ].join("-");

        dailySales[dateKey] =
            (dailySales[dateKey] || 0) + (Number(order.total) || 0);

    });

    const entries = Object.entries(dailySales)
        .sort((a, b) => a[0].localeCompare(b[0]));

    // Show the latest 14 dates with sales
    const chartData = entries.slice(-14);

    const width = canvas.clientWidth;
    const height = window.innerWidth <= 600 ? 210 : 230;
    const ratio = window.devicePixelRatio || 1;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    canvas.style.height = height + "px";

    const ctx = canvas.getContext("2d");
    const isDark =
    document.documentElement.getAttribute("data-theme") === "dark";

const chartTextColor = isDark ? "#cbd5e1" : "#475569";

const chartGridColor = isDark ? "#374151" : "#e2e8f0";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (chartData.length === 0) {

        ctx.fillStyle = chartTextColor;
        ctx.font = "16px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "No sales available for this period",
            width / 2,
            height / 2
        );

        return;
    }

    const left = 78;
const right = 15;
const top = 18;
const bottom = 35;

    const chartWidth = width - left - right;
    const chartHeight = height - top - bottom;

    const maxValue = Math.max(
        ...chartData.map(item => item[1]),
        1
    );

    // Draw horizontal grid lines and revenue labels
    ctx.font = "11px Arial";
    ctx.textAlign = "right";
    ctx.fillStyle = chartTextColor;
    ctx.strokeStyle = chartGridColor;
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {

        const value = maxValue * (4 - i) / 4;
        const y = top + (chartHeight * i / 4);

        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(width - right, y);
        ctx.stroke();

        ctx.fillText(
            "₹" + Math.round(value).toLocaleString("en-IN"),
            left - 8,
            y + 4
        );

    }

    // Draw revenue bars
    const slotWidth = chartWidth / chartData.length;
    const barWidth = Math.min(35, slotWidth * 0.55);

    chartData.forEach((item, index) => {

        const revenue = item[1];

        const barHeight =
            (revenue / maxValue) * chartHeight;

        const x =
            left + index * slotWidth + (slotWidth - barWidth) / 2;

        const y =
            top + chartHeight - barHeight;

        ctx.fillStyle = "#2563eb";

        ctx.fillRect(
            x,
            y,
            barWidth,
            barHeight
        );

        // Date labels
        const parts = item[0].split("-");

        ctx.fillStyle = chartTextColor;
        ctx.font = "10px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            parts[2] + "/" + parts[1],
            x + barWidth / 2,
           height - 12
           
        );

    });

}


// ======================================
// EXPAND AND COLLAPSE REPORTS
// ======================================

document.addEventListener("click", function(event) {

    const button = event.target.closest(".report-toggle-btn");

    if (!button) return;

    const targetId = button.dataset.target;

    const content = document.getElementById(targetId);

    if (!content) return;

    const shouldOpen = content.hidden;

    content.hidden = !shouldOpen;

    button.setAttribute(
        "aria-expanded",
        String(shouldOpen)
    );

    if (targetId === "best-selling-content") {

        button.textContent = shouldOpen
    ? "Hide Best-Selling Products ▲"
    : "View Best-Selling Products ▼";

        if (shouldOpen) {
            displayBestSellingMobiles();
        }

    }

    if (targetId === "sales-chart-content") {

        button.textContent = shouldOpen
            ? "Hide Sales Revenue ▲"
            : "View Sales Revenue ▼";

        if (shouldOpen) {
            drawSalesRevenueChart();
        }

    }
    

});
    

// Redraw chart when browser size changes
window.addEventListener("resize", function() {

    const chartContent =
        document.getElementById("sales-chart-content");

    if (chartContent && !chartContent.hidden) {
        drawSalesRevenueChart();
    }

});
// ======================================
// EXPORT SALES REPORT AS CSV
// ======================================


// ======================================
// EXPORT FILTERED SALES REPORT AS CSV
// ======================================

const exportSalesButton =
    document.getElementById("export-sales-btn");

if (exportSalesButton) {

    exportSalesButton.addEventListener("click", function() {

        // Get orders using the selected date filter
        const orders = getFilteredOrders();

        if (orders === null) {
            alert("Please select a valid date range.");
            return;
        }

        if (orders.length === 0) {
            alert("No orders found for the selected period.");
            return;
        }

        const headers = [
            "Order ID",
            "Order Date",
            "Customer Name",
            "Email",
            "Phone",
            "Delivery Address",
            "City",
            "PIN Code",
            "Products",
            "Total Amount",
            "Payment Method",
            "Status"
        ];

        const rows = orders.map(order => [

            order.orderId,
            order.orderDate,
            order.customer?.name || "",
            order.customer?.email || "",
            order.customer?.phone || "",
            order.customer?.address || "",
            order.customer?.city || "",
            order.customer?.pincode || "",

            (order.products || [])
                .map(product =>
                    `${product.name} x ${product.quantity}`
                )
                .join("; "),

            order.total,
            order.paymentMethod,
            order.status

        ]);

        // Convert values into CSV format
        const csvEscape = value =>
            '"' + String(value ?? "").replace(/"/g, '""') + '"';

        const csvContent = [
            headers,
            ...rows
        ]
        .map(row => row.map(csvEscape).join(","))
        .join("\n");

        // Create downloadable CSV file
        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "SmartMob-Sales-Report.csv";

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(url);

        alert(
            "Sales report exported successfully!\n" +
            "Total orders: " + orders.length
        );

    });

}
// =========================================
// ADMIN CUSTOM SALES PERIOD DROPDOWN
// =========================================

(function () {

    const select =
        document.getElementById("sales-period");

    const button =
        document.getElementById("sales-period-button");

    const menu =
        document.getElementById("sales-period-menu");

    const selectedText =
        document.getElementById("sales-period-selected");

    const dropdown =
        document.querySelector(".sm-sales-dropdown");

    if (!select || !button || !menu ||
        !selectedText || !dropdown) return;

    // Close dropdown

    function closeDropdown() {

        menu.hidden = true;

        button.setAttribute(
            "aria-expanded", "false"
        );

    }

    // Update selected text

    function updateSelected() {

        const option =
            select.options[select.selectedIndex];

        selectedText.textContent = option
            ? option.textContent
            : "All Time";

    }

    // Create dropdown options

    function renderOptions() {

        menu.innerHTML = "";

        Array.from(select.options).forEach(option => {

            const item =
                document.createElement("button");

            item.type = "button";

            item.className = "sm-order-option";

            const title =
                document.createElement("span");

            title.className = "sm-order-option-title";

            title.textContent = option.textContent;

            item.appendChild(title);

            const isSelected =
                select.value === option.value;

            item.classList.toggle(
                "is-selected", isSelected
            );

            item.setAttribute(
                "aria-pressed", String(isSelected)
            );

            // When an option is selected

            item.addEventListener("click", function () {

                select.value = option.value;

                select.dispatchEvent(
                    new Event("change", {
                        bubbles: true
                    })
                );

                updateSelected();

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

    // Close with Escape key

    dropdown.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeDropdown();

            button.focus();

        }

    });

    // Synchronize selected period

    select.addEventListener("change", updateSelected);

    // Initial display

    updateSelected();

    renderOptions();

})();
// =========================================
// RESET SALES DATE FILTER
// =========================================

const resetDateButton =
    document.getElementById("reset-date-filter");

if (resetDateButton) {

    resetDateButton.addEventListener("click", function () {

        // Clear date inputs

        document.getElementById("sales-from-date").value = "";

        document.getElementById("sales-to-date").value = "";

        // Return to All Time

        const periodSelect =
            document.getElementById("sales-period");

        periodSelect.value = "all";

        // Update custom dropdown and statistics

        periodSelect.dispatchEvent(
            new Event("change", {
                bubbles: true
            })
        );

    });

}
// =========================================
// SMARTMOB PREMIUM DATE PICKER
// =========================================

(function () {

    function createDatePicker(inputId) {

        const input = document.getElementById(inputId);

        if (!input) return;

        let currentMonth = new Date();

        // Calendar Wrapper

        const wrapper = document.createElement("div");

        wrapper.className = "sm-date-picker";

        input.parentNode.insertBefore(wrapper, input);

        wrapper.appendChild(input);

        // Calendar Toggle Button

        const trigger = document.createElement("button");

        trigger.type = "button";

        trigger.className = "sm-date-trigger";

        trigger.id = inputId + "-trigger";

        trigger.setAttribute("aria-expanded", "false");

        trigger.setAttribute(
            "aria-controls", inputId + "-calendar"
        );

        const label = document.querySelector(
            `label[for="${inputId}"]`
        );

        if (label) {
            label.htmlFor = trigger.id;
        }

        trigger.innerHTML = `

            <span class="sm-date-label">
                dd-mm-yyyy
            </span>

            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 aria-hidden="true">

                <rect x="3" y="5"
                      width="18" height="16"
                      rx="3"></rect>

                <path d="M16 3v4M8 3v4M3 10h18"></path>

            </svg>

        `;

        wrapper.appendChild(trigger);

        // Calendar Popup

        const calendar = document.createElement("div");

        calendar.className = "sm-calendar";

        calendar.id = inputId + "-calendar";

        calendar.hidden = true;

        calendar.innerHTML = `

            <div class="sm-calendar-header">

                <button type="button"
                        class="sm-calendar-prev"
                        aria-label="Previous month">

                    ‹

                </button>

                <span class="sm-calendar-month"></span>

                <button type="button"
                        class="sm-calendar-next"
                        aria-label="Next month">

                    ›

                </button>

            </div>

            <div class="sm-calendar-weekdays">

                <span>Su</span>
                <span>Mo</span>
                <span>Tu</span>
                <span>We</span>
                <span>Th</span>
                <span>Fr</span>
                <span>Sa</span>

            </div>

            <div class="sm-calendar-days"></div>

            <div class="sm-calendar-footer">

                <button type="button"
                        class="sm-calendar-clear">

                    Clear

                </button>

                <button type="button"
                        class="sm-calendar-today">

                    Today

                </button>

            </div>

        `;

        wrapper.appendChild(calendar);

        // Hide Original Date Input

        input.hidden = true;

        const dateLabel =
            trigger.querySelector(".sm-date-label");

        const monthLabel =
            calendar.querySelector(".sm-calendar-month");

        const daysContainer =
            calendar.querySelector(".sm-calendar-days");

        // Format Date For Original Input

        function formatValue(date) {

            const year = date.getFullYear();

            const month = String(
                date.getMonth() + 1
            ).padStart(2, "0");

            const day = String(
                date.getDate()
            ).padStart(2, "0");

            return `${year}-${month}-${day}`;

        }

        // Update Visible Date

        function updateLabel() {

            if (input.value) {

                const [year, month, day] =
                    input.value.split("-");

                dateLabel.textContent =
                    `${day}-${month}-${year}`;

            } else {

                dateLabel.textContent = "dd-mm-yyyy";

            }

        }

        // Close Calendar

        function closeCalendar() {

            calendar.hidden = true;

            trigger.setAttribute(
                "aria-expanded", "false"
            );

        }

        // Select Date

        function selectDate(value) {

            input.value = value;

            input.dispatchEvent(
                new Event("change", {
                    bubbles: true
                })
            );

            updateLabel();

            closeCalendar();

            trigger.focus();

        }

        // Render Calendar

        function renderCalendar() {

            const year = currentMonth.getFullYear();

            const month = currentMonth.getMonth();

            monthLabel.textContent =
                currentMonth.toLocaleDateString("en-GB", {
                    month: "long",
                    year: "numeric"
                });

            daysContainer.innerHTML = "";

            const firstDay =
                new Date(year, month, 1).getDay();

            const todayValue = formatValue(new Date());

            // Generate six calendar rows

            for (let index = 0; index < 42; index++) {

                const date = new Date(
                    year,
                    month,
                    index - firstDay + 1
                );

                const value = formatValue(date);

                const dayButton =
                    document.createElement("button");

                dayButton.type = "button";

                dayButton.className = "sm-calendar-day";

                dayButton.textContent = date.getDate();

                dayButton.setAttribute("aria-label",
                    date.toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    })
                );

                // Previous / Next Month Dates

                if (date.getMonth() !== month) {

                    dayButton.classList.add("outside-month");

                }

                // Highlight Today

                if (value === todayValue) {

                    dayButton.classList.add("is-today");

                }

                // Highlight Selected Date

                const isSelected = value === input.value;

                dayButton.classList.toggle(
                    "is-selected", isSelected
                );

                dayButton.setAttribute(
                    "aria-pressed", String(isSelected)
                );

                dayButton.addEventListener("click", function () {

                    selectDate(value);

                });

                daysContainer.appendChild(dayButton);

            }

        }

        // Keep Popup Within Screen

        function positionCalendar() {

            calendar.style.left = "0px";

            const rect = calendar.getBoundingClientRect();

            const viewport = document.documentElement.clientWidth;

            if (rect.right > viewport - 12) {

                calendar.style.left =
                    `${viewport - 12 - rect.right}px`;

            }

        }

        // Open Calendar

        trigger.addEventListener("click", function () {

            if (!calendar.hidden) {

                closeCalendar();

                return;

            }

            if (input.value) {

                currentMonth =
                    new Date(input.value + "T00:00:00");

            } else {

                currentMonth = new Date();

            }

            renderCalendar();

            calendar.hidden = false;

            trigger.setAttribute(
                "aria-expanded", "true"
            );

            positionCalendar();

        });

        // Previous Month

        calendar.querySelector(".sm-calendar-prev")
            .addEventListener("click", function () {

                currentMonth = new Date(
                    currentMonth.getFullYear(),
                    currentMonth.getMonth() - 1,
                    1
                );

                renderCalendar();

            });

        // Next Month

        calendar.querySelector(".sm-calendar-next")
            .addEventListener("click", function () {

                currentMonth = new Date(
                    currentMonth.getFullYear(),
                    currentMonth.getMonth() + 1,
                    1
                );

                renderCalendar();

            });

        // Clear Date

        calendar.querySelector(".sm-calendar-clear")
            .addEventListener("click", function () {

                selectDate("");

            });

        // Select Today

        calendar.querySelector(".sm-calendar-today")
            .addEventListener("click", function () {

                selectDate(formatValue(new Date()));

            });

        // Close When Clicking Outside

        document.addEventListener("click", function (event) {

            if (!wrapper.contains(event.target)) {

                closeCalendar();

            }

        });

        // Escape Key

        wrapper.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeCalendar();

                trigger.focus();

            }

        });

        // Synchronize Original Input

        input.addEventListener("change", updateLabel);

        // Synchronize Reset Filter Button

        document.getElementById("reset-date-filter")
            ?.addEventListener("click", function () {

                updateLabel();

                closeCalendar();

            });

        // Close Calendar When Period Changes

        document.getElementById("sales-period")
            ?.addEventListener("change", function () {

                updateLabel();

                closeCalendar();

            });

        window.addEventListener("resize", function () {

            if (!calendar.hidden) {
                positionCalendar();
            }

        });

        updateLabel();

    }

    // Create Both Calendars

    createDatePicker("sales-from-date");

    createDatePicker("sales-to-date");

})();
// ADMIN SIDEBAR SCROLL SPY

(function () {

    const links = document.querySelectorAll(
        '.sm-admin-navigation a[href^="#"]'
    );

    const sections = Array.from(links).map(link => ({
        link,
        section: document.querySelector(
            link.getAttribute("href")
        )
    })).filter(item => item.section);

    function updateActiveNavigation() {

        if (!sections.length) return;

       const header = document.querySelector("header");

const offset = Math.max(
    0,
    header?.getBoundingClientRect().bottom || 0
) + 40;

        let currentLink = sections[0].link;

        sections.forEach(item => {

            const position =
                item.section.getBoundingClientRect().top;

            if (position <= offset) {

                currentLink = item.link;

            }

        });

        links.forEach(link => {

            const active = link === currentLink;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    window.addEventListener("resize", updateActiveNavigation);

    window.addEventListener(
        "hashchange",
        updateActiveNavigation
    );

    updateActiveNavigation();

})();
// ADMIN PRODUCT SEARCH

document.getElementById("admin-product-search")
    ?.addEventListener("input", displayAdminProducts);

    // SMARTMOB LIVE PRODUCT IMAGE PREVIEWS

function refreshAdminImagePreviews() {

    const mainInput =
        document.getElementById("mobile-image");

    const extraInput =
        document.getElementById("mobile-extra-images");

    const previewSection =
        document.getElementById("admin-image-previews");

    const previewGrid =
        document.getElementById("admin-image-preview-grid");

    if (!previewSection || !previewGrid) return;

    const mainURL = mainInput.value.trim();

    const extraURLs = extraInput.value
        .split(/\r?\n/)
        .map(url => url.trim())
        .filter(url => url && url !== mainURL);

    const previews = [];

    if (mainURL) {

        previews.push({
            url: mainURL,
            label: "Main Image"
        });

    }

    [...new Set(extraURLs)].forEach((url, index) => {

        previews.push({
            url,
            label: "Gallery Image " + (index + 1)
        });

    });

    previewGrid.innerHTML = "";
    previewSection.hidden = previews.length === 0;

    previews.forEach(item => {

        const card = document.createElement("div");
        card.className = "sm-admin-preview-card";

        const image = document.createElement("img");
        image.alt = item.label;
        image.hidden = true;

        const label = document.createElement("strong");
        label.textContent = item.label;

        const status = document.createElement("small");
        status.textContent = "Loading image...";

        image.addEventListener("load", function () {

            image.hidden = false;
            status.textContent = "Image loaded";
            status.className = "sm-preview-success";

        });

        image.addEventListener("error", function () {

            image.hidden = true;
            status.textContent = "Image unavailable";
            status.className = "sm-preview-error";

        });

        card.append(image, label, status);
        previewGrid.appendChild(card);

        image.src = item.url;

    });

}

// Update previews while entering URLs

let adminPreviewTimer;

function scheduleAdminImagePreview() {

    clearTimeout(adminPreviewTimer);

    adminPreviewTimer = setTimeout(
        refreshAdminImagePreviews,
        350
    );

}

document.getElementById("mobile-image")
    .addEventListener("input", scheduleAdminImagePreview);

document.getElementById("mobile-extra-images")
    .addEventListener("input", scheduleAdminImagePreview);

// Clear previews after saving or cancelling

document.getElementById("product-form")
    .addEventListener("reset", function () {

        scheduleAdminImagePreview();

    });
// SMARTMOB ADMIN HEADER HEIGHT

(function () {

    const header = document.querySelector("header");

    if (!header) return;

    function updateHeaderHeight() {

        document.body.style.setProperty(
            "--sm-admin-header-height",
            header.offsetHeight + "px"
        );

    }

    updateHeaderHeight();

    const observer = new ResizeObserver(
        updateHeaderHeight
    );

    observer.observe(header);

})();
new MutationObserver(() => {

    drawSalesRevenueChart();

}).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"]
});