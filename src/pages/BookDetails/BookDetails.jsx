import "./BookDetails.css";
import { useParams } from "react-router-dom";

import { books } from "../../data/books";
import { useCart } from "../../hooks/useCart";
import Stars from "../../components/Stars/Stars";

import { toast } from "react-toastify";

function BookDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const book = books.find(
    (item) => item.id === Number(id)
  );

  if (!book) {
    return (
      <div className="book-not-found">
        <h2>Book Not Found</h2>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(book);

    toast.success(
      `${book.title} added to cart 🛒`
    );
  };

  return (
    <div className="book-details-container">
      <div className="book-image-section">
        <img
          src={book.cover}
          alt={book.title}
          className="book-details-image"
        />
      </div>

      <div className="book-info-section">
        <h1>{book.title}</h1>

        <h3>{book.author}</h3>

        <Stars />

        <span className="book-category">
          {book.category}
        </span>

        <h2 className="book-price">
          ₹{book.price}
        </h2>

        <p className="book-description">
          {book.description ||
            "This book offers valuable insights, practical lessons, and an engaging reading experience for readers of all levels."}
        </p>

        <button
          className="add-cart-btn"
          onClick={handleAddToCart}
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default BookDetails;