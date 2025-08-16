import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

const Home = ({ showMessage }) => {
  const { products, addToCart, user } = useContext(AppContext);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const uniqueCategories = ["All", ...new Set(products.map((p) => p.category))];
    setCategories(uniqueCategories);

    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== "All") {
      filtered = filtered.filter((product) => product.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory]);

  const handleAddToCart = async (product) => {
    try {
      await addToCart(product);
      showMessage(`${product.name} added to cart!`, "success");
    } catch (error) {
      showMessage(error.message || "Failed to add to cart", "error");
    }
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1 style={{ textAlign: "center" }}>Welcome to E-Commerce</h1>
        <p style={{ textAlign: "center", marginBottom: "20px" }}>Discover amazing products at unbeatable prices</p>

        <div className="categories-list">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "category-btn active" : "category-btn"}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAddToCart={handleAddToCart}
              user={user}
              showMessage={showMessage}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state-wrapper">
          <svg
            className="empty-state-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="100"
            height="100"
            fill="none"
            stroke="#555"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9.172 16.172a4 4 0 015.656 0" />
            <path d="M9 10h.01" />
            <path d="M15 10h.01" />
            <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3>No products found</h3>
          <p>Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
