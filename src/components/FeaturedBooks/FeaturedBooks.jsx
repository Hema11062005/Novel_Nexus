import "./FeaturedBooks.css";
import BookCard from "../BookCard/BookCard";
import { books } from "../../data/books";

function FeaturedBooks() {
    return (
    <section className="featured-books">
        <h2>Featured Books</h2>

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

export default FeaturedBooks;