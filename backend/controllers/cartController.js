// backend/controllers/cartController.js
const User = require('../models/User');
const Product = require('../models/Product');

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
exports.getCart = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('cart.productId');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Transform cart data to ensure consistent structure
    const cartItems = user.cart.map(item => ({
      _id: item._id,
      productId: item.productId._id,
      product: item.productId,
      quantity: item.quantity
    }));
    
    res.json(cartItems);
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    // Validate product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check stock availability
    if (product.stock < quantity) {
      return res.status(400).json({ message: `Only ${product.stock} items available in stock` });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if product already in cart
    const existingItemIndex = user.cart.findIndex(item => item.productId.toString() === productId);
    
    if (existingItemIndex > -1) {
      // Update quantity if already in cart
      user.cart[existingItemIndex].quantity += quantity;
    } else {
      // Add new item to cart
      user.cart.push({ productId, quantity });
    }

    await user.save();
    await user.populate('cart.productId');
    
    // Transform response to consistent structure
    const cartItems = user.cart.map(item => ({
      _id: item._id,
      productId: item.productId._id,
      product: item.productId,
      quantity: item.quantity
    }));
    
    res.json(cartItems);
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
exports.removeFromCart = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Remove item from cart
    user.cart = user.cart.filter(item => item.productId.toString() !== req.params.id);
    await user.save();
    await user.populate('cart.productId');
    
    // Transform response
    const cartItems = user.cart.map(item => ({
      _id: item._id,
      productId: item.productId._id,
      product: item.productId,
      quantity: item.quantity
    }));
    
    res.json(cartItems);
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update item quantity in cart
// @route   PUT /api/cart/:id
// @access  Private
exports.updateQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;
    if (quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1' });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: `Only ${product.stock} items available in stock` });
    }

    const cartItem = user.cart.find(item => item.productId.toString() === req.params.id);
    if (!cartItem) {
      return res.status(404).json({ message: 'Item not in cart' });
    }

    cartItem.quantity = quantity;
    await user.save();
    await user.populate('cart.productId');
    
    // Transform response
    const cartItems = user.cart.map(item => ({
      _id: item._id,
      productId: item.productId._id,
      product: item.productId,
      quantity: item.quantity
    }));
    
    res.json(cartItems);
  } catch (error) {
    console.error('Update quantity error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
exports.clearCart = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.cart = [];
    await user.save();
    
    res.json([]);
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};