import { useState } from "react";
import { books } from "../../data/books";
import { categories } from "../../data/categories";

import BookCard from "../../components/BookCard/BookCard";
import SearchBar from "../../components/SearchBar/SearchBar";

import "./Books.css";

function Books() {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredBooks = books.filter((book) => {
    const matchesSearch = book.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
        selectedCategory === "All" ||
        book.category === selectedCategory;

    return matchesSearch && matchesCategory;
    });

    return (
    <div className="books-page">
        <h1>All Books</h1>

      {/* Search + Category Filter */}
        <div className="filters">
        <SearchBar
            search={search}
            setSearch={setSearch}
        />

        <select
            value={selectedCategory}
            onChange={(e) =>
            setSelectedCategory(e.target.value)
            }
        >
            {categories.map((category) => (
            <option
                key={category}
                value={category}
            >
                {category}
            </option>
            ))}
        </select>
        </div>

        <div className="books-grid">
        {filteredBooks.map((book) => (
            <BookCard
            key={book.id}
            book={book}
            />
        ))}
        </div>
    </div>
    );
}

export default Books;