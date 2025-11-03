import React from "react";
import "./CartWidget.css";

const CartWidget = () => {
  return (
    <div className="cart-widget">
      <div className="cart-icon">
        <span className="cart-pixel">🎮</span>
        <span className="cart-text">CART</span>
      </div>
      <span className="cart-count">3</span>
    </div>
  );
};

export default CartWidget;
