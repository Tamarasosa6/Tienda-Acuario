let PRODUCTS = [];


async function loadProducts(){
try{
const res = await fetch('data/productos.json');
PRODUCTS = await res.json();
return PRODUCTS;
}catch(e){
console.error('Error cargando productos:', e);
PRODUCTS = [];
return PRODUCTS;
}
}


function getProductById(id){
return PRODUCTS.find(p => p.id === Number(id));
}


function reduceStock(id, qty){
const p = getProductById(id);
if(!p) return false;
if(p.stock < qty) return false;
p.stock -= qty;
return true;
}


function increaseStock(id, qty){
const p = getProductById(id);
if(!p) return false;
p.stock += qty;
return true;
}