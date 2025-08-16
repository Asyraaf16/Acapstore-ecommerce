// frontend/src/pages/Admin.js
import React, { useContext, useState, useEffect, useCallback } from 'react';
import '../styles/Admin.css';
import { AppContext } from '../context/AppContext';
import { productService } from '../services/api';

const Admin = ({ showMessage }) => {
  const { user } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '',
    stock: ''
  });

  const fetchProducts = useCallback(async () => {
    try {
      const res = await productService.getProducts();
      setProducts(res.data);
    } catch (error) {
      showMessage('Error fetching products', 'error');
    }
  }, [showMessage, setProducts]);

  useEffect(() => {
    if (activeTab === 'products') {
      fetchProducts();
    }
  }, [activeTab, fetchProducts]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await productService.updateProduct(currentProduct._id, formData);
        showMessage('Product updated successfully', 'success');
      } else {
        await productService.createProduct(formData);
        showMessage('Product created successfully', 'success');
      }
      fetchProducts();
      resetForm();
    } catch (error) {
      showMessage('Error saving product', 'error');
    }
  };

  const handleEdit = (product) => {
    setIsEditing(true);
    setCurrentProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      stock: product.stock
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.deleteProduct(id);
        showMessage('Product deleted successfully', 'success');
        fetchProducts();
      } catch (error) {
        showMessage('Error deleting product', 'error');
      }
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      image: '',
      stock: ''
    });
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
        <p className="text-gray-600">You must be an admin to access this page.</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-container">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h2>
      
      <div className="admin-tabs">
        <button onClick={() => setActiveTab('dashboard')} className={`admin-tab ${activeTab === 'dashboard' ? 'active' : ''}`}>
          Dashboard
        </button>
        <button onClick={() => setActiveTab('products')} className={`admin-tab ${activeTab === 'products' ? 'active' : ''}`}>
          Products
        </button>
        <button onClick={() => setActiveTab('orders')} className={`admin-tab ${activeTab === 'orders' ? 'active' : ''}`}>
          Orders
        </button>
        <button onClick={() => setActiveTab('users')} className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`}>
          Users
        </button>
      </div>

{activeTab === 'dashboard' && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3 className="stat-title">Total Sales</h3>
            <p className="stat-value text-blue-600">$12,345</p>
            <p className="stat-change">+12% from last month</p>
          </div>
          
          <div className="stat-card">
            <h3 className="stat-title">Total Orders</h3>
            <p className="stat-value text-green-600">247</p>
            <p className="stat-change">+8% from last month</p>
          </div>
          
          <div className="stat-card">
            <h3 className="stat-title">Products</h3>
            <p className="stat-value text-purple-600">{products.length}</p>
            <p className="stat-change">Active products</p>
          </div>
          
          <div className="stat-card">
            <h3 className="stat-title">Customers</h3>
            <p className="stat-value text-orange-600">1,234</p>
            <p className="stat-change">Registered users</p>
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div>
          <div className="product-management-header">
            <h3 className="product-management-title">Manage Products</h3>
          </div>

          <div className="product-form-container">
            <form onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} required></textarea>
              </div>
              <div className="form-group">
                <label>Price</label>
                <input type="number" name="price" value={formData.price} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input type="text" name="category" value={formData.category} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Image URL</label>
                <input type="text" name="image" value={formData.image} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Stock</label>
                <input type="number" name="stock" value={formData.stock} onChange={handleInputChange} required />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">{isEditing ? 'Update' : 'Create'}</button>
                {isEditing && <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>}
              </div>
            </form>
          </div>

          <div className="products-table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td className="product-cell">
                      <div className="product-image-wrapper">
                        <img className="product-image" src={product.image} alt={product.name} />
                      </div>
                      <div className="product-name">{product.name}</div>
                    </td>
                    <td>${product.price}</td>
                    <td>{product.category}</td>
                    <td>{product.stock}</td>
                    <td className="action-buttons">
                      <button onClick={() => handleEdit(product)} className="edit-btn">Edit</button>
                      <button onClick={() => handleDelete(product._id)} className="delete-btn">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Order Management</h3>
          <div className="bg-white rounded-lg border p-6 text-center">
            <p className="text-gray-600">Order management functionality coming soon.</p>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-6">User Management</h3>
          <div className="bg-white rounded-lg border p-6 text-center">
            <p className="text-gray-600">User management functionality coming soon.</p>
          </div>
        </div>
      )}

    </div>
  );
};

export default Admin;