/* ==========================================================
                ShopNexa Product Details
========================================================== */

// Get selected product ID from LocalStorage
const productId = Number(
    localStorage.getItem("selectedProduct")
);

// Find selected product from products array
const product = products.find(
    item => item.id === productId
);


// ==========================================================
// DOM Elements
// ==========================================================

const productImage =
    document.getElementById("productImage");

const productName =
    document.getElementById("productName");

const productPrice =
    document.getElementById("productPrice");

const productDescription =
    document.getElementById("productDescription");

const relatedProducts =
    document.getElementById("relatedProducts");

const quantityInput =
    document.getElementById("quantity");

const addCartBtn =
    document.getElementById("addCartBtn");

const buyBtn =
    document.getElementById("buyBtn");


/* ==========================================================
                    Load Product
========================================================== */

function loadProduct() {

    if (!product) {

        if (productName) {

            productName.textContent =
                "Product Not Found";

        }

        if (productDescription) {

            productDescription.textContent =
                "The selected product is unavailable.";

        }

        if (addCartBtn) {

            addCartBtn.disabled = true;

        }

        if (buyBtn) {

            buyBtn.disabled = true;

        }

        return;

    }


    if (productImage) {

        productImage.src = product.image;

        productImage.alt = product.name;

    }


    if (productName) {

        productName.textContent = product.name;

    }


    if (productPrice) {

        productPrice.innerHTML = `

            ₹${product.price}

            <span class="old-price">

                ₹${product.oldPrice}

            </span>

        `;

    }


    if (productDescription) {

        productDescription.textContent =
            product.description;

    }


    // Update browser title

    document.title =
        `${product.name} | ShopNexa`;

}


/* ==========================================================
                    Load Product Rating
========================================================== */

function loadProductRating() {

    if (!product) return;


    const ratingContainer =
        document.querySelector(".rating");


    if (!ratingContainer) return;


    ratingContainer.innerHTML = `

        <span class="rating-star">

            ★ ${product.rating}

        </span>

        <span class="rating-reviews">

            (${product.reviews} reviews)

        </span>

    `;

}


/* ==========================================================
                Related Products
========================================================== */

function loadRelatedProducts() {

    if (!product || !relatedProducts) return;


    const related = products.filter(item => {

        return (

            item.category === product.category

            &&

            item.id !== product.id

        );

    });


    if (related.length === 0) {

        relatedProducts.innerHTML = `

            <div class="no-products">

                <h3>No Related Products Found</h3>

            </div>

        `;

        return;

    }


    let html = "";


    related.slice(0, 4).forEach(item => {

        html += `

            <div class="product-card">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="product-content">

                    <h3>

                        ${item.name}

                    </h3>


                    <p>

                        ${item.brand}

                    </p>


                    <div class="product-rating">

                        <span>

                            ★ ${item.rating}

                        </span>

                        <small>

                            (${item.reviews} reviews)

                        </small>

                    </div>


                    <div class="product-price">

                        ₹${item.price}

                        <span class="old-price">

                            ₹${item.oldPrice}

                        </span>

                    </div>


                    <button
                        onclick="openProduct(${item.id})"
                    >

                        View Product

                    </button>

                </div>

            </div>

        `;

    });


    relatedProducts.innerHTML = html;

}


/* ==========================================================
                    Open Product
========================================================== */

function openProduct(id) {

    localStorage.setItem(
        "selectedProduct",
        id
    );

    window.location.href =
        "product.html";

}


/* ==========================================================
                Get Valid Quantity
========================================================== */

function getQuantity() {

    if (!quantityInput) return 1;


    let quantity =
        Number(quantityInput.value);


    if (

        !Number.isInteger(quantity)

        ||

        quantity < 1

    ) {

        quantity = 1;

        quantityInput.value = 1;

    }


    return quantity;

}


/* ==========================================================
                Add Product To Cart
========================================================== */

function addProductToCart() {

    if (!product) return;


    let cart = JSON.parse(

        localStorage.getItem("cart")

    ) || [];


    const quantity = getQuantity();


    const existing = cart.find(

        item => item.id === product.id

    );


    if (existing) {

        existing.quantity += quantity;

    }

    else {

        cart.push({

            id: product.id,

            quantity: quantity

        });

    }


    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );


    updateCartCount();


    return cart;

}


/* ==========================================================
                    Add To Cart Button
========================================================== */

if (addCartBtn) {

    addCartBtn.addEventListener(

        "click",

        () => {

            addProductToCart();


            alert(

                "✅ Product added to cart successfully!"

            );

        }

    );

}


/* ==========================================================
                    Buy Now
========================================================== */

if (buyBtn) {

    buyBtn.addEventListener(

        "click",

        () => {

            /*
                Important:

                Buy Now first adds the selected product
                to cart.

                Checkout page can then process the order.
            */

            addProductToCart();


            window.location.href =
                "checkout.html";

        }

    );

}


/* ==========================================================
                Update Cart Badge
========================================================== */

function updateCartCount() {

    const badge =
        document.getElementById("cartCount");


    if (!badge) return;


    const cart = JSON.parse(

        localStorage.getItem("cart")

    ) || [];


    const totalItems = cart.reduce(

        (total, item) => {

            return total + item.quantity;

        },

        0

    );


    badge.textContent = totalItems;


    badge.style.display =

        totalItems === 0

            ? "none"

            : "flex";

}


/* ==========================================================
                Quantity Input Validation
========================================================== */

if (quantityInput) {

    quantityInput.addEventListener(

        "change",

        () => {

            getQuantity();

        }

    );

}


/* ==========================================================
                    Initialize Page
========================================================== */

loadProduct();

loadProductRating();

loadRelatedProducts();

updateCartCount();