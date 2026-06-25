# TJ Trendy Cart 🛒

A simple front-end e-commerce demo — browse products, add them to a cart, adjust quantities, and place an order. Built with plain HTML, CSS, and JavaScript (no frameworks, no build step).

![TJ Trendy Cart logo](assets/logo.jpg)

## Live features

- Product grid with images, prices, and an "Add to Cart" action
- Cart page with quantity controls, item removal, and a running total
- Cart count badge in the nav that updates live across pages
- Cart state persisted in `localStorage`, so it survives a page refresh
- Fully responsive layout (mobile → desktop)

## Why I built this

I wanted to practice working with `localStorage` as a lightweight "database" for a small shopping cart flow — no backend, just the browser. It started as a single messy prototype and I went back and refactored it into something closer to how I'd structure a real small project: shared cart logic in one file, page-specific behavior in another, everything styled from one stylesheet.

## Tech stack

- HTML5
- CSS3 (custom properties, flexbox, grid)
- Vanilla JavaScript (ES6+)
- `localStorage` Web API

No dependencies, no npm install — just open the files in a browser.

## Project structure

```
tj-trendy-cart/
├── index.html        # Product listing page
├── cart.html          # Cart page
├── style.css          # Shared styles for both pages
├── cart-store.js       # Shared cart logic (get/save/add, badge updates)
├── script.js           # Products page behavior (add-to-cart clicks)
├── cart.js             # Cart page behavior (qty, remove, place order)
└── assets/
    └── logo.jpg
```

## Running it locally

No build tools needed. Clone the repo and open `index.html` in your browser:

```bash
git clone https://github.com/<your-username>/tj-trendy-cart.git
cd tj-trendy-cart
open index.html   # or just double-click it
```

Or serve it locally if you prefer (avoids any `file://` quirks with some browsers):

```bash
npx serve .
```

## What I'd add next

- [ ] A "checkout" form (name, address) before placing the order
- [ ] Filter/sort controls on the product grid
- [ ] Swap `localStorage` for a small backend + real cart persistence per user
- [ ] Basic unit tests for the cart logic in `cart-store.js`

## License

MIT — feel free to fork and use this as a starting point for your own practice project.
