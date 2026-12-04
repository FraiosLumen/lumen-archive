import WorkCard from "./WorkCard";

function LiteratureSection({
  writings,
  categories,
  selectedCategory,
  onCategoryChange,
  onOpen,
}) {
  return (
    <section className="literature-section" id="literature">
      <div className="section-heading">
        <p className="section-eyebrow">THE WRITTEN COLLECTION</p>
        <h2>Archived Sentiments</h2>
        <p className="section-description">
          A collection of poems, prose, fragments, reflections, and letters preserved through words.
        </p>
      </div>

      <div className="literature-controls">
        <label htmlFor="category-filter" className="category-label">
          Explore by Category
        </label>

        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="category-select"
        >
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="literature-grid">
        {writings.length > 0 ? (
          writings.map((writing) => (
            <WorkCard key={writing.id} writing={writing} onOpen={onOpen} />
          ))
        ) : (
          <div className="empty-literature">
            <p>No writings found in this category.</p>
          </div>
        )}
      </div>

      <div className="literature-count">
        <span>{writings.length}</span>
        <p>{writings.length === 1 ? "Writing in Collection" : "Writings in Collection"}</p>
      </div>
    </section>
  );
}

export default LiteratureSection;