
import React from "react";
import "./Cart.css";

function Cart({ cart, setCart, onContinueShopping }) {
  // Increase quantity
  function increaseQuantity(id) {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    );

    setCart(updatedCart);
    localStorage.setItem("aegon-cart", JSON.stringify(updatedCart));
  }

  // Decrease quantity
  function decreaseQuantity(id) {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
    localStorage.setItem("aegon-cart", JSON.stringify(updatedCart));
  }

  // Remove product
  function removeItem(id) {
    const updatedCart = cart.filter((item) => item.id !== id);

    setCart(updatedCart);
    localStorage.setItem("aegon-cart", JSON.stringify(updatedCart));
  }

  // Calculate total
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  return (
    <section className="cart-page">
      <div className="cart-header">
        <h2>My Shopping Cart</h2>

        <button
          className="continue-btn"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Your Cart is Empty!</h3>
          <p>Add some fresh products to your shopping cart.</p>

          <button onClick={onContinueShopping}>
            Shop Now
          </button>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-products">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>

                  <p className="cart-price">
                    ₹{item.price}
                  </p>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      -
                    </button>

                    <span>{item.quantity || 1}</span>

                    <button onClick={() => increaseQuantity(item.id)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <div className="item-total">
                  ₹{item.price * (item.quantity || 1)}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Items</span>
              <span>
                {cart.reduce(
                  (total, item) => total + (item.quantity || 1),
                  0
                )}
              </span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span>Free</span>
            </div>

            <hr />

            <div className="summary-row grand-total">
              <strong>Total</strong>
              <strong>₹{totalPrice}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={() => alert("Checkout feature coming soon!")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cart;
