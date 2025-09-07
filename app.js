
const PRODUCTS = [
  {id:1, name:"Brake Pads (Front)", price:1499, img:"https://picsum.photos/seed/p1/600/600", tag:"Braking"},
  {id:2, name:"Engine Oil 5W-30 (1L)", price:799, img:"https://picsum.photos/seed/p2/600/600", tag:"Oil"},
  {id:3, name:"Air Filter", price:399, img:"https://picsum.photos/seed/p3/600/600", tag:"Filter"},
  {id:4, name:"Spark Plug (Set of 4)", price:1199, img:"https://picsum.photos/seed/p4/600/600", tag:"Ignition"},
  {id:5, name:"Clutch Plate", price:2499, img:"https://picsum.photos/seed/p5/600/600", tag:"Transmission"},
  {id:6, name:"Headlight Bulb H4", price:299, img:"https://picsum.photos/seed/p6/600/600", tag:"Lighting"},
  {id:7, name:"Radiator Coolant (1L)", price:349, img:"https://picsum.photos/seed/p7/600/600", tag:"Cooling"},
  {id:8, name:"Wiper Blades (Pair)", price:449, img:"https://picsum.photos/seed/p8/600/600", tag:"Accessories"},
  {id:9, name:"Battery 35Ah", price:3499, img:"https://picsum.photos/seed/p9/600/600", tag:"Electrical"},
  {id:10, name:"Fuel Filter", price:599, img:"https://picsum.photos/seed/p10/600/600", tag:"Filter"},
  {id:11, name:"Timing Belt", price:1599, img:"https://picsum.photos/seed/p11/600/600", tag:"Belt"},
  {id:12, name:"Wheel Bearing", price:999, img:"https://picsum.photos/seed/p12/600/600", tag:"Suspension"},
  {id:13, name:"Gear Oil 75W-90 (1L)", price:699, img:"https://picsum.photos/seed/p13/600/600", tag:"Oil"},
  {id:14, name:"Horn (Twin Tone)", price:899, img:"https://picsum.photos/seed/p14/600/600", tag:"Electrical"},
  {id:15, name:"Side Mirror (Left)", price:799, img:"https://picsum.photos/seed/p15/600/600", tag:"Body"},
  {id:16, name:"Brake Disc (Front)", price:2199, img:"https://picsum.photos/seed/p16/600/600", tag:"Braking"},
  {id:17, name:"Cabin Filter", price:499, img:"https://picsum.photos/seed/p17/600/600", tag:"Filter"},
  {id:18, name:"Shock Absorber (Rear)", price:2799, img:"https://picsum.photos/seed/p18/600/600", tag:"Suspension"},
  {id:19, name:"OBD2 Scanner (Basic)", price:1299, img:"https://picsum.photos/seed/p19/600/600", tag:"Diagnostics"},
  {id:20, name:"Tire Inflator (12V)", price:1499, img:"https://picsum.photos/seed/p20/600/600", tag:"Accessories"}
];

function fmt(n){ return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(n); }

function addToCart(id){
  const cart = JSON.parse(localStorage.getItem('cart')||'[]');
  const item = cart.find(x=>x.id===id);
  if(item){ item.qty += 1; } else { cart.push({id, qty:1}); }
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Added to cart');
}

function getCart(){
  return JSON.parse(localStorage.getItem('cart')||'[]');
}

function removeFromCart(id){
  let cart = getCart().filter(x=>x.id!==id);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
}

function changeQty(id, delta){
  let cart = getCart();
  const item = cart.find(x=>x.id===id);
  if(!item) return;
  item.qty = Math.max(1, item.qty+delta);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
}

function renderProducts(filter=""){
  const grid = document.getElementById('products');
  if(!grid) return;
  const q = filter.toLowerCase();
  grid.innerHTML = "";
  PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q)).forEach(p=>{
    const el = document.createElement('div');
    el.className = 'card product';
    el.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="pill">${p.tag}</div>
      <h3>${p.name}</h3>
      <div class="price">${fmt(p.price)}</div>
      <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    grid.appendChild(el);
  });
}

function renderCart(){
  const wrap = document.getElementById('cart');
  const totalEl = document.getElementById('total');
  if(!wrap || !totalEl) return;
  const cart = getCart();
  wrap.innerHTML = "";
  let total = 0;
  if(cart.length===0){
    wrap.innerHTML = '<div class="note">Your cart is empty.</div>';
    totalEl.textContent = fmt(0);
    return;
  }
  cart.forEach(ci=>{
    const p = PRODUCTS.find(x=>x.id===ci.id);
    const line = p.price * ci.qty;
    total += line;
    const row = document.createElement('div');
    row.className = 'card';
    row.style.display = 'grid';
    row.style.gridTemplateColumns = '80px 1fr auto';
    row.style.gap = '12px';
    row.innerHTML = `
      <img src="${p.img}" style="width:80px;height:80px;border-radius:10px;border:1px solid #1e2633;object-fit:cover">
      <div>
        <strong>${p.name}</strong><div class="note">${fmt(p.price)} × ${ci.qty}</div>
        <div class="kv">
          <button class="btn outline" onclick="changeQty(${p.id}, -1)">-</button>
          <span class="badge">Qty: ${ci.qty}</span>
          <button class="btn outline" onclick="changeQty(${p.id}, 1)">+</button>
          <button class="btn outline" onclick="removeFromCart(${p.id})">Remove</button>
        </div>
      </div>
      <div class="price">${fmt(line)}</div>
    `;
    wrap.appendChild(row);
  });
  totalEl.textContent = fmt(total);
}

function fakeCheckout(){
  const cart = getCart();
  if(cart.length===0){ alert('Cart is empty'); return; }
  alert('Order placed (DEMO). Payments are simulated.'); 
  localStorage.removeItem('cart');
  window.location.href = 'index.html#order-success';
}

document.addEventListener('DOMContentLoaded', ()=>{
  const pg = document.body.dataset.page;
  if(pg==='shop'){ renderProducts(); 
    const search = document.getElementById('search');
    if(search){ search.addEventListener('input', e=>renderProducts(e.target.value)); }
  }
  if(pg==='cart'){ renderCart(); }
});
