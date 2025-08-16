// frontend/src/components/Header.js
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Header = ({ showMessage }) => {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    showMessage("Logged out successfully!", "success");
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <div className="logo-icon">
            <Link to="/" className="logo-link">
              <img
                src="/logo.png"
                alt="Logo"
                style={{ height: "40px", width: "auto" }}
              ></img>
            </Link>
          </div>
        </div>

        <div className="search-container">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <svg
              className="search-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="#555" // change to your preferred color
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </form>
        </div>

        <div className="user-actions">
          <Link to="/cart" className="cart-button">
            <svg
              className="cart-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5M7 13v8a1 1 0 001 1h8a1 1 0 001-1v-8m-9 0V6a1 1 0 011-1h2a1 1 0 011 1v7z"
              />
            </svg>
            {user && (
              <span className="cart-count">{user.cart?.length || 0}</span>
            )}
          </Link>

          {user ? (
            <div className="user-menu">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="user-button"
              >
                <span className="user-name">{user.name}</span>
                <svg
                  className="user-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {showUserMenu && (
                <div className="user-dropdown">
                  {user.role === "admin" && (
                    <Link
                      to="/admin"
                      onClick={() => setShowUserMenu(false)}
                      className="dropdown-item"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <Link
                    to="/cart"
                    onClick={() => setShowUserMenu(false)}
                    className="dropdown-item"
                  >
                    My Cart
                  </Link>
                  <button onClick={handleLogout} className="dropdown-item">
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="login-button">
                Login
              </Link>
              <Link to="/register" className="register-button">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
