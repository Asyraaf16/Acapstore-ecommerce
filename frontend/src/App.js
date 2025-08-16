// frontend/src/App.js
import React, { useState, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppContext } from './context/AppContext';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Payment from './pages/Payment';
import Admin from './pages/Admin';
import ProductDetail from './pages/ProductDetail';
import ProtectedRoute from './components/ProtectedRoute';
import './styles/ProductCard.css';
import './styles/App.css'; // Regular CSS
import './styles/Cart.css';
import './styles/Payment.css';

const App = () => {
  const { loading } = useContext(AppContext);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 3000);
  };

  if (loading) {
    return (
      <div className="app-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app app-new">
        <Header showMessage={showMessage} />
        
        {message && (
          <div className={`message-toast ${messageType}`}>
            {message}
          </div>
        )}

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home showMessage={showMessage} />} />
            <Route path="/login" element={<Login showMessage={showMessage} />} />
            <Route path="/register" element={<Register showMessage={showMessage} />} />
            <Route 
              path="/cart" 
              element={
                <ProtectedRoute>
                  <Cart showMessage={showMessage} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/payment" 
              element={
                <ProtectedRoute>
                  <Payment showMessage={showMessage} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute adminOnly>
                  <Admin showMessage={showMessage} />
                </ProtectedRoute>
              } 
            />
            <Route path="/product/:id" element={<ProductDetail showMessage={showMessage} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;