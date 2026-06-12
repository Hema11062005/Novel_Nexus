import "./SearchBar.css";

function SearchBar({ search, setSearch }) {
    return (
    <div className="search-container">
        <input
        className="search-input"
        type="text"
        placeholder="🔍 Search books by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />
    </div>
    );
    <div className="filters">
    <SearchBar
    search={search}
    setSearch={setSearch}
    />

    <select>
    <option>All Categories</option>
    <option>Fiction</option>
    <option>Technology</option>
    <option>Science</option>
    </select>
</div>
}

export default SearchBar;