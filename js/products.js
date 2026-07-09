/* ==========================================================
                ShopNexa Products Page
========================================================== */

const container = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const productCount = document.getElementById("productCount");

function displayProducts(productList) {
    if (!container) return;

    if (productCount) {
        productCount.textContent =
            `Showing ${productList.length} product${productList.length !== 1 ? "s" : ""}`;
    }

    if (productList.length === 0) {
        container.innerHTML = `
            <div class="no-products">
                <h2>No Products Found 😕</h2>
                <p>Try selecting another category.</p>
            </div>
        `;
        return;
    }

    let output = "";

    productList.forEach(product => {
        output += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">

                <div class="product-content">
                    <h3>${product.name}</h3>
                    <p>${product.brand}</p>

                    <div class="product-rating">
                        <span>★ ${product.rating}</span>
                        <small>(${product.reviews} reviews)</small>
                    </div>

                    <div class="product-price">
                        ₹${product.price}
                        <span class="old-price">₹${product.oldPrice}</span>
                    </div>

                    <button onclick="viewProduct(${product.id})">
                        View Product
                    </button>
                </div>
            </div>
        `;
    });

    container.innerHTML = output;
}

function viewProduct(id) {
    localStorage.setItem("selectedProduct", id);
    window.location.href = "product.html";
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", () => {
        const selectedCategory = categoryFilter.value;

        const filteredProducts =
            selectedCategory === "All"
                ? products
                : products.filter(
                    product => product.category === selectedCategory
                );

        displayProducts(filteredProducts);
    });
}

function updateCartCount() {
    const badge = document.getElementById("cartCount");
    if (!badge) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const totalItems = cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    badge.textContent = totalItems;
    badge.style.display = totalItems === 0 ? "none" : "flex";
}

displayProducts([...products].sort((a, b) => a.price - b.price));
updateCartCount();
