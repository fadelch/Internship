import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext, AddToCartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const cart = useContext(CartContext);

  const { addToCart, removeFromCart, decreaseQuantity } =
    useContext(AddToCartContext);

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const totalQuantity = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>🛒 Your cart is empty</h2>

          <Link to="/products" className="shop-btn">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.map((item) => {
              return (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.title} />

                  <div className="cart-details">
                    <h3>{item.title}</h3>
                    <p>${item.price.toFixed(2)}</p>

                    <div className="quantity">
                      <button onClick={() => decreaseQuantity(item.id)}>
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => addToCart(item)}>+</button>
                    </div>
                  </div>

                  <div className="cart-actions">
                    <h3>{(item.price * item.quantity).toFixed(2)}$</h3>

                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-total">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <strong>{totalQuantity}</strong>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{totalPrice.toFixed(2)}$</strong>
            </div>

            <hr />

            <div className="summary-row final-total">
              <span>Total</span>
              <strong>{totalPrice.toFixed(2)}$</strong>
            </div>

            <Link to="/checkout" className="shop-btn">
              Proceed to Checkout →
            </Link>

            <Link to="/products" className="continue-shopping">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
