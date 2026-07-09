/* ==========================================================
                    Checkout
========================================================== */

const checkoutForm =
document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Order Placed Successfully!");

    localStorage.removeItem("cart");

    window.location.href="confirmation.html";

});