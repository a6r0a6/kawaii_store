function loadProducts(){

let container = document.getElementById("products");

products.forEach(product => {

container.innerHTML += `
<div class="card">

<img src="${product.image}" alt="${product.title}">

<h4>${product.title}</h4>

<p>$${product.price}</p>

<button onclick="addToCart(${product.id})">
Add to cart
</button>

</div>
`;

});

}

window.onload = function(){

loadProducts();

}