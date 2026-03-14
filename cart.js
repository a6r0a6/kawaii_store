function addToCart(productId){

let user = localStorage.getItem("currentUser");

if(!user){

alert("You must login first!");
window.location="login.html";
return;

}

let product = products.find(p => p.id === productId);

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let item = cart.find(p => p.id === productId);

if(item){

item.quantity++;

}else{

product.quantity = 1;
cart.push(product);

}

localStorage.setItem("cart", JSON.stringify(cart));

alert("Added to cart 🩷");

updateCartCount();

}