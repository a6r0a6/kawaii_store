function register(){

let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

let users=JSON.parse(localStorage.getItem("users"))||[];

users.push({email,password});

localStorage.setItem("users",JSON.stringify(users));

alert("Account created!");
window.location="login.html";

}

function login(){

let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

let users=JSON.parse(localStorage.getItem("users"))||[];

let user=users.find(u=>u.email===email && u.password===password);

if(user){

localStorage.setItem("currentUser",email);
alert("Welcome!");
window.location="index.html";

}else{

alert("Invalid credentials");

}

}

function logout(){

localStorage.removeItem("currentUser");
window.location="index.html";

}

function checkLogin(){

let user=localStorage.getItem("currentUser");

if(!user){

alert("You must login first!");
window.location="login.html";

}

}