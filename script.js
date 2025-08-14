// Cart variables
let cartCount = 0;
let cartItems = [];

// Get search input and all product cards
const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll(".product");

let activeCategory = "all"; // default category

// Function to filter by category
function filterProducts(category) {
    activeCategory = category.toLowerCase();
    filterDisplay();
}

// Function to filter by search and category
function filterDisplay() {
    const searchValue = searchInput.value.toLowerCase();

    products.forEach(product => {
        const productName = product.querySelector("h3").textContent.toLowerCase();
        const matchesCategory = (activeCategory === "all") || product.classList.contains(activeCategory);
        const matchesSearch = productName.includes(searchValue);

        if (matchesCategory && matchesSearch) {
            product.style.display = "flex"; // use flex for better layout
        } else {
            product.style.display = "none";
        }
    });
}

// Search input keyup event
searchInput.addEventListener("keyup", filterDisplay);

// Function to show toast notification
function showToast(message) {
    const toast = document.createElement("div");
    toast.textContent = message;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#007bff";
    toast.style.color = "#fff";
    toast.style.padding = "10px 20px";
    toast.style.borderRadius = "10px";
    toast.style.boxShadow = "0 4px 6px rgba(0,0,0,0.2)";
    toast.style.zIndex = "1000";
    toast.style.fontSize = "14px";
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s ease";

    document.body.appendChild(toast);

    // Fade in
    setTimeout(() => toast.style.opacity = "1", 10);

    // Remove after 2 seconds
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// Function to add items to cart
function addToCart(productName, price) {
    cartCount++;
    cartItems.push({ name: productName, price });
    document.getElementById("cart-count").innerText = cartCount;
    showToast(`${productName} added to cart!`);
}
