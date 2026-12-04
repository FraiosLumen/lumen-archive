function WorkCard({ writing, onOpen }) {
  return (
    <article className="literature-card">
      <div className="literature-card-content">
        <span className="literature-card-category">{writing.category}</span>

        <h3>
          <button
            type="button"
            className="literature-card-link"
            onClick={() => onOpen(writing)}
          >
            {writing.title}
          </button>
        </h3>

        {writing.excerpt && (
          <p className="literature-card-excerpt">{writing.excerpt}</p>
        )}

        <div className="literature-card-bottom">
          <span className="literature-card-date">{writing.date}</span>
          <span className="literature-card-arrow" aria-hidden="true">↗</span>
        </div>
      </div>
    </article>
  );
}

export default WorkCard;