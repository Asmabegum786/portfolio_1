/* ==========================================================================
   TJ Trendy Cart — Products page behaviour
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.add-btn');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const name = button.dataset.name;
      const price = Number(button.dataset.price);

      addToCart(name, price);
      flashAdded(button);
    });
  });
});
