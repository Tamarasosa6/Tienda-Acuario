(async function(){
  const search = qs('#search');
  const categoria = qs('#categoria');

  function renderProducts(list){
    productosContainer.innerHTML = '';
    list.forEach(p=>{
      const node = template.content.cloneNode(true);
      const article = node.querySelector('.card');
      const img = node.querySelector('.card-img');
      const title = node.querySelector('.card-title');
      const price = node.querySelector('.card-price');
      const stock = node.querySelector('.card-stock');
      const input = node.querySelector('.cantidad-input');
      const btn = node.querySelector('.agregar');

      img.src = p.imagen || 'https://via.placeholder.com/400x300';
      img.alt = p.nombre;
      title.textContent = p.nombre;
      price.textContent = formatPrice(p.precio);
      stock.textContent = `Stock: ${p.stock}`;
      input.max = p.stock;

      btn.addEventListener('click', ()=>{
        const qty = Number(input.value) || 1;
        if(qty < 1) return alert('Cantidad inválida');
        if(qty > p.stock) return alert('No hay suficiente stock');
        addToCart(p.id, qty);
      });

      productosContainer.appendChild(node);
    });
  }

  function filterAndRender(){
    const q = (search.value || '').toLowerCase();
    const cat = categoria.value;
    let list = PRODUCTS.slice();
    if(cat !== 'all') list = list.filter(x => x.categoria === cat);
    if(q) list = list.filter(x => x.nombre.toLowerCase().includes(q));
    renderProducts(list);
  }

  function addToCart(id, qty){
    const product = getProductById(id);
    if(!product) return alert('Producto no encontrado');
    if(product.stock < qty) return alert('Stock insuficiente');

    const cart = getCart();
    const existing = cart.find(i => i.id === product.id);
    if(existing){
      if(product.stock < existing.qty + qty) return alert('Supera stock disponible');
      existing.qty += qty;
    }else{
      cart.push({ id: product.id, nombre: product.nombre, precio: product.precio, qty });
    }

    product.stock -= qty;
    saveCart(cart);
    filterAndRender();
    alert('Agregado al carrito');
  }

  search.addEventListener('input', filterAndRender);
  categoria.addEventListener('change', filterAndRender);

  filterAndRender();
})();
