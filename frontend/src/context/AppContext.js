// frontend/src/context/AppContext.js
import React, { createContext, useState, useEffect } from 'react';
import { authService, productService, cartService } from '../services/api';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Load user if token exists
        const token = localStorage.getItem('token');
        if (token) {
          const userData = await authService.getCurrentUser();
          setUser(userData.data);
        }

        // Load products
        const productsData = await productService.getProducts();
        setProducts(productsData.data);

        // Load cart if user is logged in
        if (user) {
          try {
            const cartData = await cartService.getCart();
            // Ensure cart data is properly structured
            const formattedCart = Array.isArray(cartData.data) ? cartData.data : [];
            setCart(formattedCart);
          } catch (error) {
            console.error('Failed to load cart:', error);
            setCart([]);
          }
        }
      } catch (error) {
        console.error('Initialization error:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, [user]);

  const login = async (email, password) => {
    try {
      const response = await authService.login({ email, password });
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setUser(user);
      return user;
    } catch (error) {
      throw error;
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await authService.register({ name, email, password });
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setUser(user);
      return user;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setCart([]);
  };

  const addToCart = async (product, quantity = 1) => {
    try {
      if (!user) {
        throw new Error('Please login to add items to cart');
      }

      const response = await cartService.addToCart(product._id, quantity);
      // Ensure response data is properly structured
      const formattedCart = Array.isArray(response.data) ? response.data : [];
      setCart(formattedCart);
      return formattedCart;
    } catch (error) {
      throw error;
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const response = await cartService.removeFromCart(productId);
      // Ensure response data is properly structured
      const formattedCart = Array.isArray(response.data) ? response.data : [];
      setCart(formattedCart);
      return formattedCart;
    } catch (error) {
      throw error;
    }
  };

  const updateCartQuantity = async (productId, quantity) => {
    try {
      const response = await cartService.updateQuantity(productId, quantity);
      // Ensure response data is properly structured
      const formattedCart = Array.isArray(response.data) ? response.data : [];
      setCart(formattedCart);
      return formattedCart;
    } catch (error) {
      throw error;
    }
  };

  const clearCart = async () => {
    try {
      await cartService.clearCart();
      setCart([]);
    } catch (error) {
      throw error;
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      products,
      cart,
      loading,
      login,
      register,
      logout,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart
    }}>
      {children}
    </AppContext.Provider>
  );
};