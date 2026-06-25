/* ==========================================================================
   TJ Trendy Cart — Cart page behaviour
   ========================================================================== */

function renderCart() {
  const cart = getCart();
  const listEl = document.getElementById('cartList');
  const totalEl = document.getElementById('cartTotal');
  const placeOrderBtn = document.getElementById('placeOrderBtn');

  listEl.innerHTML = '';

  if (cart.length === 0) {
    listEl.innerHTML = '<li class="empty-cart">Your cart is empty. Go add something trendy.</li>';
    totalEl.textContent = '0';
    placeOrderBtn.disabled = true;
    return;
  }

  placeOrderBtn.disabled = false;
  let total = 0;

  cart.forEach((item, index) => {
    const lineTotal = item.price * item.qty;
    total += lineTotal;

    const li = document.createElement('li');
    li.className = 'cart-row';
    li.innerHTML = `
      <span class="cart-row-name">${item.name}</span>
      <div class="cart-row-controls">
        <button class="qty-btn" data-action="decrease" data-index="${index}" aria-label="Decrease quantity">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" data-action="increase" data-index="${index}" aria-label="Increase quantity">+</button>
        <span class="cart-row-price">₹${lineTotal}</span>
        <button class="remove-btn" data-action="remove" data-index="${index}">Remove</button>
      </div>
    `;
    listEl.appendChild(li);
  });

  totalEl.textContent = total;
}

function handleCartClick(event) {
  const target = event.target;
  const action = target.dataset.action;
  if (!action) return;

  const index = Number(target.dataset.index);
  const cart = getCart();
  const item = cart[index];
  if (!item) return;

  if (action === 'increase') {
    item.qty += 1;
  } else if (action === 'decrease') {
    item.qty -= 1;
    if (item.qty <= 0) cart.splice(index, 1);
  } else if (action === 'remove') {
    cart.splice(index, 1);
  }

  saveCart(cart);
  renderCart();
}

function placeOrder() {
  const cart = getCart();
  if (cart.length === 0) return;

  alert('Order placed successfully! Thanks for shopping with TJ Trendy Cart.');
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
  window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', () => {
  renderCart();
  document.getElementById('cartList').addEventListener('click', handleCartClick);
  document.getElementById('placeOrderBtn').addEventListener('click', placeOrder);
});
