export default function CategoryTabs({ categories, activeCategory, onCategoryChange, counts }) {
  return (
    <div className="category-tabs" role="tablist" aria-label="Категории уроков">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          role="tab"
          aria-selected={activeCategory === category}
          className={`category-tab ${activeCategory === category ? 'active' : ''}`}
          onClick={() => onCategoryChange(category)}
        >
          <span>{category}</span>
          <span className="tab-count">{counts[category] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
