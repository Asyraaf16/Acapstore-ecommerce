// backend/routes/cart.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { 
  getCart, 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  clearCart 
} = require('../controllers/cartController');

// @route   GET api/cart
// @desc    Get user's cart
// @access  Private
router.get('/', auth, getCart);

// @route   POST api/cart
// @desc    Add item to cart
// @access  Private
router.post('/', auth, addToCart);

// @route   DELETE api/cart/:id
// @desc    Remove item from cart
// @access  Private
router.delete('/:id', auth, removeFromCart);

// @route   PUT api/cart/:id
// @desc    Update item quantity in cart
// @access  Private
router.put('/:id', auth, updateQuantity);

// @route   DELETE api/cart
// @desc    Clear cart
// @access  Private
router.delete('/', auth, clearCart);

module.exports = router;