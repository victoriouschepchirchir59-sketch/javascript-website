import { products } from "../data/products.js";

// Initialize cart (can also load from localStorage)
let cart = [];

// Function to update cart quantity in header
function updateCartQuantity() {
  const cartQuantityElement = document.querySelector('.js-cart-quantity');
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartQuantityElement.textContent = totalQuantity;
}

// Function to render products dynamically
function renderProducts() {
  const productsGrid = document.querySelector('.js-products-grid');
  productsGrid.innerHTML = '';

  products.forEach(product => {
    const productHTML = document.createElement('div');
    productHTML.classList.add('product-container');

    productHTML.innerHTML = `
      <div class="product-image-container">
        <img class="product-image" src="${product.image}" alt="${product.name}">
      </div>

      <div class="product-name limit-text-to-2-lines">
        ${product.name}
      </div>

      <div class="product-rating-container">
        <img class="product-rating-stars" src="images/ratings/rating-${Math.round(product.rating.stars*10)}.png">
        <div class="product-rating-count link-primary">
          ${product.rating.count}
        </div>
      </div>

      <div class="product-price">
        $${(product.priceCents / 100).toFixed(2)}
      </div>

      <div class="pro]duct-quantity-container">
        <select class="quantity-select">
          ${[...Array(10).keys()].map(i => `<option value="${i+1}">${i+1}</option>`).join('')}
        </select>
      </div>

      <div class="product-spacer"></div>

      <div class="added-to-cart" style="display: none;">
        <img src="images/icons/checkmark.png"> Added
      </div>

      <button class="add-to-cart-button button-primary">
        Add to Cart
      </button>
    `;

    // Add event listener for "Add to Cart"
    const addToCartBtn = productHTML.querySelector('.add-to-cart-button');
    addToCartBtn.addEventListener('click', () => {
      const quantity = parseInt(productHTML.querySelector('.quantity-select').value);

      const existingItem = cart.find(item => item.productId === product.id);
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.push({ productId: product.id, quantity });
      }

      // Show "Added" message briefly
      const addedMsg = productHTML.querySelector('.added-to-cart');
      addedMsg.style.display = 'block';
      setTimeout(() => { addedMsg.style.display = 'none'; }, 1500);

      updateCartQuantity();
    });

    productsGrid.appendChild(productHTML);
  });
}

// Initial render
renderProducts();
updateCartQuantity();