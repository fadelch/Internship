import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/shop-logo.png";
import "./Header.css";
import { CartContext } from "../context/CartContext";
function Header() {
  const cart = useContext(CartContext);

  const totalQuantity = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
  return (
    <header>
      <div className="logo">
        <img src={logo} alt="ReactShop logo" />

        <h2>
          React<span>Shop</span>
        </h2>
      </div>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart" className="cart-link">
          🛒 Cart
          <span className="cart-count">{totalQuantity}</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
