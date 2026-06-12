import "./Cart.css";
import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Cart is Empty 🛒</h2>

        <Link to="/books">
          <button className="shop-btn">
            Continue Shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="cart-item"
        >
          <img
            src={item.cover}
            alt={item.title}
          />

          <div className="cart-details">
            <h3>{item.title}</h3>

            <p>{item.author}</p>

            <p className="price">
              ₹{item.price}
            </p>
          </div>

          <div className="quantity-controls">
            <button
              onClick={() =>
                decreaseQuantity(item.id)
              }
            >
              −
            </button>

            <span>
              {item.quantity}
            </span>

            <button
              onClick={() =>
                increaseQuantity(item.id)
              }
            >
              +
            </button>
          </div>

          <button
            className="remove-btn"
            onClick={() =>
              removeFromCart(item.id)
            }
          >
            Remove
          </button>
        </div>
      ))}

      <div className="cart-summary">
        <h2>
          Total: ₹{totalPrice}
        </h2>

        <Link to="/checkout">
          <button className="checkout-btn">
            Proceed to Checkout
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Cart;