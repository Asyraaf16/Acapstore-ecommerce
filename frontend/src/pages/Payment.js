// frontend/src/pages/Payment.js
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Payment = ({ showMessage }) => {
  const { cart, clearCart } = useContext(AppContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Reuse the same calculation logic as in Cart page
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

  const cartSubtotal = Array.isArray(cart) ? cart.reduce((total, item) => {
    return total + calculateItemTotal(item);
  }, 0) : 0;

  const shipping = cartSubtotal > 50 ? 0 : 5.99;
  const tax = cartSubtotal * 0.08;
  const cartTotal = cartSubtotal + shipping + tax;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = 'Card number is required';
    } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }
    
    if (!formData.expiry.trim()) {
      newErrors.expiry = 'Expiry date is required';
    } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiry)) {
      newErrors.expiry = 'Expiry date must be in MM/YY format';
    }
    
    if (!formData.cvv.trim()) {
      newErrors.cvv = 'CVV is required';
    } else if (!/^\d{3,4}$/.test(formData.cvv)) {
      newErrors.cvv = 'CVV must be 3-4 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (cart.length === 0) {
      showMessage('Your cart is empty', 'error');
      return;
    }

    setLoading(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear cart after successful payment
      await clearCart();
      
      showMessage('Payment successful! Your order has been placed.', 'success');
      navigate('/');
    } catch (error) {
      showMessage('Payment failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/cart');
  };

  if (!Array.isArray(cart) || cart.length === 0) {
    return (
      <div className="payment-empty-state">
        <div className="empty-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5M7 13v8a1 1 0 001 1h8a1 1 0 001-1v-8m-9 0V6a1 1 0 011-1h2a1 1 0 011 1v7z" />
          </svg>
        </div>
        <h2>Your cart is empty</h2>
        <p>You need items in your cart to proceed to payment.</p>
        <button onClick={() => navigate('/')} className="btn-primary">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-header">
        <h1>Checkout</h1>
        <p>Complete your purchase</p>
      </div>

      <div className="payment-content">
        <div className="payment-form">
          <h2>Payment Information</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name on Card</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'input-error' : ''}
                placeholder="John Doe"
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="cardNumber">Card Number</label>
              <input
                type="text"
                id="cardNumber"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                className={errors.cardNumber ? 'input-error' : ''}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
              />
              {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
            </div>

            <div className="form-row">
              <div className="form-group half">
                <label htmlFor="expiry">Expiry Date</label>
                <input
                  type="text"
                  id="expiry"
                  name="expiry"
                  value={formData.expiry}
                  onChange={handleChange}
                  className={errors.expiry ? 'input-error' : ''}
                  placeholder="MM/YY"
                  maxLength="5"
                />
                {errors.expiry && <span className="error-message">{errors.expiry}</span>}
              </div>

              <div className="form-group half">
                <label htmlFor="cvv">CVV</label>
                <input
                  type="text"
                  id="cvv"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  className={errors.cvv ? 'input-error' : ''}
                  placeholder="123"
                  maxLength="4"
                />
                {errors.cvv && <span className="error-message">{errors.cvv}</span>}
              </div>
            </div>

            <div className="payment-actions">
              <button
                type="button"
                onClick={handleCancel}
                className="btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={loading}
              >
                {loading ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
              </button>
            </div>
          </form>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>
          
          <div className="order-items">
            {cart.map((item) => {
              const product = item.product || {};
              const itemTotal = calculateItemTotal(item);
              
              if (!product._id) return null;

              return (
                <div key={item._id || product._id} className="order-item">
                  <div className="item-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="item-details">
                    <h3>{product.name}</h3>
                    <p className="item-quantity">Qty: {item.quantity}</p>
                  </div>
                  <div className="item-price">
                    ${itemTotal.toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="summary-details">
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
          </div>

          <div className="secure-payment">
            <div className="secure-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 15v3m-3 0h6M12 6v.01M12 8v.01M12 10v.01M12 12v.01M12 14v.01M12 16v.01M12 18v.01M12 20v.01" />
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
              </svg>
            </div>
            <p>Your payment is secure and encrypted</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;