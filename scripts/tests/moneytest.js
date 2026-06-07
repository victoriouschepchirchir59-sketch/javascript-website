import { addToCart, removeFromCart, cart } from '../data/cart.js';

if (cart.length === 0) {
  console.error('Cart is empty. Please add items to the cart before running the tests.');
}else{
    console.log('Initial cart:', cart);
}