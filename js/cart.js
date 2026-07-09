/* ==========================================================
                    ShopNexa Cart
========================================================== */

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];


/* ==========================================================
                    Load Cart
========================================================== */

function loadCart() {

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h2>Your Cart is Empty 🛒</h2>

                <p>Add some products and start shopping.</p>

                <a href="products.html">

                    <button class="continue-shopping-btn">
                        Continue Shopping
                    </button>

                </a>

            </div>

        `;

        cartTotal.textContent = "Total : ₹0";

        updateCartCount();

        return;
    }


    let html = "";

    let total = 0;


    cart.forEach(item => {

        const product = products.find(product => product.id === item.id);

        if (!product) return;


        const itemTotal = product.price * item.quantity;

        total += itemTotal;


        html += `

            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="cart-product-image"
                >

                <div class="cart-product-info">

                    <h3>${product.name}</h3>

                    <p>${product.brand}</p>

                    <div class="product-price">

                        ₹${product.price}

                    </div>


                    <div class="quantity-controls">

                        <button onclick="decreaseQuantity(${product.id})">
                            −
                        </button>

                        <span>
                            ${item.quantity}
                        </span>

                        <button onclick="increaseQuantity(${product.id})">
                            +
                        </button>

                    </div>


                    <p class="item-total">

                        Item Total : ₹${itemTotal}

                    </p>


                    <button
                        class="remove-btn"
                        onclick="removeItem(${product.id})"
                    >

                        Remove

                    </button>

                </div>

            </div>

        `;

    });


    cartItems.innerHTML = html;

    cartTotal.textContent = `Total : ₹${total}`;

    updateCartCount();

}


/* ==========================================================
                Increase Quantity
========================================================== */

function increaseQuantity(id) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity++;

    saveCart();

}


/* ==========================================================
                Decrease Quantity
========================================================== */

function decreaseQuantity(id) {

    const item = cart.find(item => item.id === id);

    if (!item) return;


    if (item.quantity > 1) {

        item.quantity--;

    } else {

        removeItem(id);

        return;

    }


    saveCart();

}


/* ==========================================================
                    Remove Item
========================================================== */

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

}


/* ==========================================================
                    Save Cart
========================================================== */

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    loadCart();

}


/* ==========================================================
                Update Cart Badge
========================================================== */

function updateCartCount() {

    const badge = document.getElementById("cartCount");

    if (!badge) return;


    const totalItems = cart.reduce(

        (total, item) => total + item.quantity,

        0

    );


    badge.textContent = totalItems;


    if (totalItems === 0) {

        badge.style.display = "none";

    } else {

        badge.style.display = "flex";

    }

}


/* ==========================================================
                    Checkout
========================================================== */

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your cart is empty 🛒");

            return;

        }


        window.location.href = "checkout.html";

    });

}


/* ==========================================================
                    Load Cart Page
========================================================== */

loadCart();