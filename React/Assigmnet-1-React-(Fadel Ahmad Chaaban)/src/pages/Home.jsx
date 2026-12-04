import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import banner from "../assets/shopping-banner.jpg";
import ProductCard from "../components/ProductCard";
import "./Home.css";

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((result) => {
        const categories = [
          "men's clothing",
          "women's clothing",
          "electronics",
          "jewelery",
        ];

        const selectedProducts = categories
          .map((category) => {
            return result.data.find((item) => item.category === category);
          })
          .filter((item) => item !== undefined);

        setFeaturedProducts(selectedProducts);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-content">
          <span className="welcome">WELCOME TO REACTSHOP</span>

          <h1>
            Find something
            <br />
            <span>you'll love.</span>
          </h1>

          <p>
            Explore our collection of everyday essentials, electronics, clothing
            and more at affordable prices.
          </p>

          <Link to="/products" className="hero-btn">
            🛒 Browse Products →
          </Link>
        </div>

        <img
          src={banner}
          alt="ReactShop online shopping"
          className="hero-image"
        />
      </section>
      <h2 className="features-title">Why Shop With Us?</h2>
      <div className="features">
        <div className="feature">
          <div className="feature-icon">📦</div>
          <h3>Quality Products</h3>
          <p>Discover something for everyone.</p>
        </div>

        <div className="feature">
          <div className="feature-icon">🏷️</div>
          <h3>Affordable Prices</h3>
          <p>Find products within your budget.</p>
        </div>

        <div className="feature">
          <div className="feature-icon">🛡️</div>
          <h3>Easy Shopping</h3>
          <p>A simple and convenient experience.</p>
        </div>
      </div>

      <section className="featured-products">
        <span className="section-label">EXPLORE OUR STORE</span>

        <div className="featured-heading">
          <h2>Featured Products</h2>

          <Link to="/products" className="view-all">
            View All Products →
          </Link>
        </div>

        <p className="section-description">A few picks from our collection.</p>

        {loading ? (
          <p>Loading Products...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <div className="featured-grid">
            {featuredProducts.map((item) => {
              return <ProductCard key={item.id} product={item} />;
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
