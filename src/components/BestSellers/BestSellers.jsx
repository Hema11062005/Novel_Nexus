import "./BestSellers.css";
import BookCard from "../BookCard/BookCard";
import { books } from "../../data/books";

function BestSellers() {
    return (
    <section className="best-sellers">
        <h2>Best Sellers</h2>

        <div className="books-grid">
        {books.map((book) => (
            <BookCard
            key={book.id}
            book={book}
            />
        ))}
        </div>
    </section>
    );
}

export default BestSellers;