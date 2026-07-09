/* ==========================================================
                ShopNexa - Main JavaScript
========================================================== */

// Wait until the HTML page is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // Display featured products on Home Page
    displayFeaturedProducts();

    // Scroll To Top Button
    scrollToTop();

    updateCartCount();

});

/* ==========================================================
                Display Featured Products
========================================================== */

function displayFeaturedProducts() {

    const productContainer = document.getElementById("latestProducts");

    // If the section doesn't exist, stop the function
    if (!productContainer) return;

    // Show only featured products
    const featuredProducts = products.filter(product => product.featured);

    let output = "";

    featuredProducts.forEach(product => {

        output += `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-content">

                <h3>${product.name}</h3>

                <p>${product.brand}</p>

                <div class="product-price">

                    ₹${product.price}

                </div>

                <button
                    onclick="viewProduct(${product.id})">

                    View Product

                </button>

            </div>

        </div>

        `;

    });

    productContainer.innerHTML = output;

}

/* ==========================================================
                View Product
========================================================== */

function viewProduct(id){

    localStorage.setItem("selectedProduct", id);

    window.location.href = "product.html";

}

/* ==========================================================
                Scroll To Top
========================================================== */

function scrollToTop(){

    const btn = document.getElementById("scrollTop");

    if(!btn) return;

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 300){

            btn.style.display="flex";

        }

        else{

            btn.style.display="none";

        }

    });

    btn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}
/* ==========================================================
                Update Cart Badge
========================================================== */

function updateCartCount() {

    const badge = document.getElementById("cartCount");

    if (!badge) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalItems = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
    });

    badge.textContent = totalItems;

    if (totalItems === 0) {
        badge.style.display = "none";
    } else {
        badge.style.display = "flex";
    }
}