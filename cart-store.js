/* ==========================================================================
   TJ Trendy Cart — Shared cart logic
   Used by both index.html and cart.html
   ========================================================================== */

const CART_KEY = 'tjTrendyCart';

/** Read the cart array from localStorage. Returns [] if empty or missing. */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (err) {
    console.error('Could not read cart from storage:', err);
    return [];
  }
}

/** Persist the cart array to localStorage. */
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

/** Add a product to the cart, or bump its quantity if it's already there. */
function addToCart(name, price) {
  const cart = getCart();
  const existing = cart.find((item) => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  saveCart(cart);
  return existing ? existing.qty : 1;
}

/** Update the little orange count badge in the nav, on every page. */
function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;

  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalItems;
  badge.style.display = totalItems > 0 ? 'inline-flex' : 'none';
}

/** Brief visual confirmation on the button that was just clicked. */
function flashAdded(button) {
  const originalText = button.textContent;
  button.textContent = 'Added ✓';
  button.classList.add('added');
  button.disabled = true;

  setTimeout(() => {
    button.textContent = originalText;
    button.classList.remove('added');
    button.disabled = false;
  }, 900);
}

document.addEventListener('DOMContentLoaded', updateCartBadge);
