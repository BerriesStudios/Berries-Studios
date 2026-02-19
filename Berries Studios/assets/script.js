// ---------------- CART SYSTEM ----------------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

function loadCart() {
    const container = document.getElementById("cart-items");
    const totalBox = document.getElementById("cart-total");

    if (!container) return;

    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        container.innerHTML += `
            <li class="list-group-item d-flex justify-content-between">
                ${item.name}
                <span>$${item.price}</span>
            </li>
        `;
    });

    totalBox.innerHTML = "$" + total;
}

// ---------------- IMAGE UPLOAD PREVIEW ----------------
function setupUploadPreview() {
    const input = document.getElementById("imageUpload");
    const preview = document.getElementById("preview");

    if (!input) return;

    input.addEventListener("change", function () {
        const file = this.files[0];
        if (file) {
            preview.src = URL.createObjectURL(file);
            preview.classList.remove("d-none");
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadCart();
    setupUploadPreview();
});
// ---------------- THEME TOGGLE ----------------
function setupThemeToggle() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;

    // Load saved theme
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
        document.body.classList.add("dark-mode");
        btn.textContent = "Light Mode";
    }

    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        btn.textContent = isDark ? "Light Mode" : "Dark Mode";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}
// ---------------- DESIGNS STORAGE ----------------
let defaultDesigns = [
    { name: "Minimalist Floral", price: 25, image: "https://via.placeholder.com/400x250" },
    { name: "Olive Branch Art", price: 30, image: "https://via.placeholder.com/400x250" },
    { name: "Fig Leaf Illustration", price: 35, image: "https://via.placeholder.com/400x250" }
];

function getDesigns() {
    const stored = JSON.parse(localStorage.getItem("designs"));
    return stored && stored.length ? stored : defaultDesigns;
}

function saveDesigns(designs) {
    localStorage.setItem("designs", JSON.stringify(designs));
}

// Render designs on designs.html
function loadDynamicDesigns() {
    const container = document.getElementById("designsContainer");
    if (!container) return;

    const designs = getDesigns();
    container.innerHTML = "";

    designs.forEach(d => {
        container.innerHTML += `
        <div class="col-md-4">
            <div class="card shadow-sm">
                <img src="${d.image || 'https://via.placeholder.com/400x250'}" class="card-img-top">
                <div class="card-body">
                    <h5 class="card-title">${d.name}</h5>
                    <p class="card-text">$${d.price}</p>
                    <button class="btn btn-success" onclick="addToCart('${d.name}', ${d.price})">Add to Cart</button>
                </div>
            </div>
        </div>`;
    });
}

// Admin form logic
function setupAdminForm() {
    const form = document.getElementById("adminForm");
    const list = document.getElementById("adminDesignList");
    if (!form || !list) return;

    function renderAdminList() {
        const designs = getDesigns();
        list.innerHTML = "";
        designs.forEach((d, i) => {
            list.innerHTML += `
                <li class="list-group-item d-flex justify-content-between align-items-center">
                    ${d.name} - $${d.price}
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteDesign(${i})">Delete</button>
                </li>`;
        });
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("designName").value.trim();
        const price = parseFloat(document.getElementById("designPrice").value);
        const image = document.getElementById("designImage").value.trim();

        if (!name || isNaN(price)) return;

        const designs = getDesigns();
        designs.push({ name, price, image });
        saveDesigns(designs);
        form.reset();
        renderAdminList();
        alert("Design added!");
    });

    window.deleteDesign = function (index) {
        const designs = getDesigns();
        designs.splice(index, 1);
        saveDesigns(designs);
        renderAdminList();
    };

    renderAdminList();
}