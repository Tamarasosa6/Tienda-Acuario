// utils.js - funciones auxiliares


function qs(sel){return document.querySelector(sel)}
function qsa(sel){return Array.from(document.querySelectorAll(sel))}


function formatPrice(n){
return new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS'}).format(n);
}


function getCart(){
try{
return JSON.parse(localStorage.getItem('CART')) || [];
}catch(e){return []}
}


function saveCart(cart){
localStorage.setItem('CART', JSON.stringify(cart));
updateCartCount();
}


function updateCartCount(){
const cart = getCart();
const count = cart.reduce((s,i)=>s+i.qty,0);
const el = qs('#cart-count');
if(el) el.textContent = count;
}


function findCartItem(id){
const cart = getCart();
return cart.find(i => i.id === Number(id));
}


// Llamada inicial para mostrar el contador
updateCartCount();