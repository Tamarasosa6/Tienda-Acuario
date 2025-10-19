
(function(){
  const container = qs('#carrito-container');
  const resumen = qs('#resumen');
  const finalizarBtn = qs('#finalizar');

  function renderCart(){
    const cart = getCart();
    container.innerHTML = '';
    if(cart.length === 0){
      container.innerHTML = '<p>El carrito está vacío.</p>';
      resumen.innerHTML = '';
      return;
    }

    cart.forEach(item =>{
      const row = document.createElement('div');
      row.className = 'cart-item';

      const product = getProductById(item.id) || {};

      row.innerHTML = `
        <img src="${product.imagen || 'https://via.placeholder.com/400x300'}" alt="${item.nombre}">
        <div class="meta">
          <strong>${item.nombre}</strong>
          <div class="small">Precio unitario: ${formatPrice(item.precio)}</div>
          <div class="small">Stock disponible: ${typeof product.stock === 'number' ? product.stock : 'N/A'}</div>
        </div>
        <div>
          <input type="number" min="1" value="${item.qty}" data-id="${item.id}" class="qty-input">
          <div class="small">Subtotal: <span class="item-sub">${formatPrice(item.qty * item.precio)}</span></div>
          <button class="btn remove" data-id="${item.id}">Eliminar</button>
        </div>
      `;

      container.appendChild(row);
    });

    renderResumen();
    attachEvents();
  }

  function renderResumen(){
    const cart = getCart();
    const total = cart.reduce((s,i) => s + i.qty * i.precio, 0);
    resumen.innerHTML = `<p>Total: <strong>${formatPrice(total)}</strong></p>`;
  }

  function attachEvents(){
   
    const removes = container.querySelectorAll('.remove');
    removes.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        removeFromCart(id);
      });
    });

  
    const qtyInputs = container.querySelectorAll('.qty-input');
    qtyInputs.forEach(inp => {
      inp.addEventListener('change', () => {
        const id = Number(inp.dataset.id);
        const val = Number(inp.value) || 1;
        updateQty(id, val);
      });
    });
  }

  function removeFromCart(id){
    let cart = getCart();
    const item = cart.find(i => i.id === id);
    if(!item) return;


    increaseStock(id, item.qty);

    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    renderCart();
    updateCartCount();
  }

  function updateQty(id, qty){
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    const product = getProductById(id);
    if(!item || !product) return;
    if(qty < 1) {
    
      return alert('La cantidad debe ser al menos 1');
    }

    
    const available = (typeof product.stock === 'number') ? (product.stock + item.qty) : Infinity;
    if(qty > available) return alert('Supera stock disponible');

    
    product.stock -= qty; 
    item.qty = qty;
    saveCart(cart);
    renderCart();
    updateCartCount();
  }

  finalizarBtn.addEventListener('click', () => {
    const cart = getCart();
    if(cart.length === 0) return alert('Carrito vacío');

    localStorage.removeItem('CART');
    alert('Compra realizada. ¡Gracias!');
    updateCartCount();
    renderCart();
  });

  
  renderCart();
})();
