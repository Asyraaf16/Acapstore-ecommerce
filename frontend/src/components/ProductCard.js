// frontend/src/components/ProductCard.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart, user, showMessage }) => {
  const [showAdminActions, setShowAdminActions] = useState(false);
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!user) {
      showMessage('Please login to add items to cart!', 'error');
      return;
    }
    onAddToCart(product);
    showMessage(`${product.name} added to cart!`, 'success');
  };

  const handleEditProduct = () => {
    navigate(`/admin/products/${product._id}/edit`);
    setShowAdminActions(false);
  };

  const handleDeleteProduct = () => {
    if (window.confirm(`Are you sure you want to delete ${product.name}?`)) {
      // In a real app, you would call the delete API here
      showMessage(`${product.name} deleted successfully!`, 'success');
      setShowAdminActions(false);
    }
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-image"
        />
        
        {user && user.role === 'admin' && (
          <div className="admin-badge">
            <button 
              onClick={() => setShowAdminActions(!showAdminActions)}
              className="admin-btn"
            >
              Admin
            </button>
            
            {showAdminActions && (
              <div className="admin-dropdown">
                <button onClick={handleEditProduct} className="dropdown-item">
                  Edit Product
                </button>
                <button onClick={handleDeleteProduct} className="dropdown-item danger">
                  Delete Product
                </button>
              </div>
            )}
          </div>
        )}
        
        {product.stock !== undefined && product.stock === 0 && (
          <div className="out-of-stock-badge">
            Out of Stock
          </div>
        )}
      </div>
      
      <div className="product-info">
        <div className="product-category">
          {product.category}
        </div>
        
        <h3 className="product-name">{product.name}</h3>
        
        <p className="product-description">
          {product.description}
        </p>
        
        <div className="product-price">
          ${product.price?.toFixed(2) || '0.00'}
        </div>
        
        {product.stock !== undefined && (
          <div className="product-stock">
            {product.stock} in stock
          </div>
        )}
        
        <button 
          onClick={handleAddToCart}
          disabled={!user || (product.stock !== undefined && product.stock === 0)}
          className="add-to-cart-btn"
        >
          {user && user.role === 'admin' ? 'Admin Actions' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;