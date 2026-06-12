import "./Categories.css";

function Categories({
    categories = [],
    selectedCategory,
    setSelectedCategory,
}) {
    return (
    <div className="categories">
        {categories.map((category) => (
        <button
            key={category}
            className={
            selectedCategory === category
                ? "category-btn active-category"
                : "category-btn"
            }
            onClick={() =>
            setSelectedCategory(category)
            }
        >
            {category}
        </button>
        ))}
    </div>
    );
}

export default Categories;