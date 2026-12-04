import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext, AddToCartContext } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const cart = useContext(CartContext);
  const { clearCart } = useContext(AddToCartContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [success, setSuccess] = useState(false);

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const totalQuantity = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      return;
    }

    if (!name.trim() || !phone.trim() || !address.trim()) {
      alert("Please complete all fields");
      return;
    }

    setSuccess(true);
    clearCart();
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      {success ? (
        <div className="order-success">
          <h2>✅ Order Placed Successfully!</h2>
          <p>Thank you for shopping with ReactShop.</p>

          <Link to="/products" className="shop-btn">
            Continue Shopping
          </Link>
        </div>
      ) : cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>

          <Link to="/products" className="shop-btn">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Customer Information</h2>

            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <label htmlFor="address">Delivery Address</label>
            <textarea
              id="address"
              placeholder="Enter your address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />

            <h3>Payment Method</h3>
            <p>Cash on Delivery</p>

            <button type="submit" className="shop-btn">
              Place Order
            </button>
          </form>

          <div className="cart-total">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items:</span>
              <strong>{totalQuantity}</strong>
            </div>

            <div className="summary-row">
              <span>Subtotal:</span>
              <strong>{totalPrice.toFixed(2)}$</strong>
            </div>

            <hr />

            <div className="summary-row final-total">
              <span>Total</span>
              <strong>{totalPrice.toFixed(2)}$</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Checkout;
