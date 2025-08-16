// frontend/src/pages/Cart.js
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Cart = ({ showMessage }) => {
  const { cart, removeFromCart, updateCartQuantity, clearCart } = useContext(AppContext);
  const navigate = useNavigate();

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      showMessage('Item removed from cart', 'success');
    } catch (error) {
      showMessage('Failed to remove item', 'error');
    }
  };

  const handleUpdateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      await updateCartQuantity(productId, newQuantity);
    } catch (error) {
      showMessage('Failed to update quantity', 'error');
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      try {
        await clearCart();
        showMessage('Cart cleared', 'success');
      } catch (error) {
        showMessage('Failed to clear cart', 'error');
      }
    }
  };

  const handleCheckout = () => {
    if (!Array.isArray(cart) || cart.length === 0) {
      showMessage('Your cart is empty', 'error');
      return;
    }
    navigate('/payment');
  };

  // Safely calculate item total
  const calculateItemTotal = (item) => {
    try {
      const product = item.product || {};
      const price = parseFloat(product.price) || 0;
      const quantity = parseInt(item.quantity) || 1;
      return price * quantity;
    } catch (error) {
      console.error('Error calculating item total:', error);
      return 0;
    }
  };

  // Calculate totals
  const cartSubtotal = Array.isArray(cart) ? cart.reduce((total, item) => {
    return total + calculateItemTotal(item);
  }, 0) : 0;

  const shipping = cartSubtotal > 50 ? 0 : 5.99;
  const tax = cartSubtotal * 0.08;
  const cartTotal = cartSubtotal + shipping + tax;

  if (!Array.isArray(cart) || cart.length === 0) {
    return (
      <div className="cart-empty-state">
        <div className="empty-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5M7 13v8a1 1 0 001 1h8a1 1 0 001-1v-8m-9 0V6a1 1 0 011-1h2a1 1 0 011 1v7z" />
          </svg>
        </div>
        <h2>Your cart is empty</h2>
        <p>You haven't added any items to your cart yet.</p>
        <Link to="/" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <p>{cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cart.map((item) => {
            const product = item.product || {};
            
            if (!product._id) return null;

            const itemTotal = calculateItemTotal(item);

            return (
              <div key={item._id || product._id} className="cart-item">
                <div className="item-image">
                  <img src={product.image} alt={product.name} />
                </div>
                
                <div className="item-details">
                  <h3>{product.name}</h3>
                  <p className="item-category">{product.category}</p>
                  <p className="item-description">{product.description}</p>
                </div>
                
                <div className="item-price">
                  <span className="price">${(parseFloat(product.price) || 0).toFixed(2)}</span>
                </div>
                
                <div className="item-quantity">
                  <div className="quantity-control">
                    <button 
                      onClick={() => handleUpdateQuantity(product._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="quantity-btn"
                    >
                      −
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button 
                      onClick={() => handleUpdateQuantity(product._id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  <div className="item-subtotal">
                    ${itemTotal.toFixed(2)}
                  </div>
                </div>
                
                <div className="item-actions">
                  <button 
                    onClick={() => handleRemove(product._id)}
                    className="remove-btn"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartSubtotal.toFixed(2)}</span>
          </div>
          
          <div className="summary-row">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          
          <div className="summary-row">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          
          <div className="summary-total">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          
          <div className="shipping-info">
            {shipping === 0 ? (
              <p>🎉 Free shipping on orders over $50</p>
            ) : (
              <p>Add ${Math.ceil(50 - cartSubtotal)} more for free shipping</p>
            )}
          </div>
          
          <button 
            onClick={handleCheckout}
            className="btn-checkout"
          >
            Proceed to Checkout
          </button>
          
          <button 
            onClick={handleClearCart}
            className="btn-clear"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;