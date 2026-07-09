const input=document.getElementById("searchInput");

const results=document.getElementById("searchResults");

function showProducts(list){

let html="";

list.forEach(product=>{

html+=`

<div class="product-card">

<img src="${product.image}">

<div class="product-content">

<h3>${product.name}</h3>

<p>${product.brand}</p>

<div class="product-price">

₹${product.price}

</div>

</div>

</div>

`;

});

results.innerHTML=html;

}

showProducts(products);

input.addEventListener("keyup",()=>{

const value=input.value.toLowerCase();

const filtered=products.filter(product=>{

return product.name.toLowerCase().includes(value);return (

product.name.toLowerCase().includes(value)

||

product.brand.toLowerCase().includes(value)

||

product.category.toLowerCase().includes(value)

);

});

showProducts(filtered);

});