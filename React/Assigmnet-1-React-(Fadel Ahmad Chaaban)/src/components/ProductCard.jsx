import React, { useContext } from "react";
import { AddToCartContext } from "../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useContext(AddToCartContext);

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />

        <div className="product-overlay">
          <span>{product.category}</span>

          <h2>${product.price.toFixed(2)}</h2>

          <button className="quick-add" onClick={() => addToCart(product)}>
            🛒 Quick Add
          </button>
        </div>
      </div>

      <h3>{product.title}</h3>

      <p className="category">{product.category}</p>

      <h4>{product.price.toFixed(2)}$</h4>

      <button className="add-to-cart" onClick={() => addToCart(product)}>
        🛒 Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
