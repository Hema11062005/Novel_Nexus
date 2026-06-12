import "./BookCard.css";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { useCart } from "../../hooks/useCart";

function BookCard({ book }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(book);

    toast.success(
      `${book.title} added to cart 🛒`
    );
  };

  return (
    <div className="book-card">
      <Link
        to={`/book/${book.id}`}
        className="book-link"
      >
        <img
          src={book.cover}
          alt={book.title}
        />
      </Link>

      <div className="book-content">
        <Link
          to={`/book/${book.id}`}
          className="book-link"
        >
          <h3>{book.title}</h3>
        </Link>

        <p className="author">
          {book.author}
        </p>

        <span className="price">
          ₹{book.price}
        </span>

        <button
          className="cart-btn"
          onClick={handleAddToCart}
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default BookCard;