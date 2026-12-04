function FeaturedSection({ page44, onOpen }) {
  return (
    <section className="featured-section" id="featured">
      <div className="section-heading">
        <p className="section-eyebrow">SELECTED WORK</p>
        <h2>Featured</h2>
        <p className="section-description">Some pages hold more than words.</p>
      </div>

      {page44 && (
        <article className="page44-feature">
          <div className="page44-image">
            <img src="/images/featured/page-44.jpg" alt="Page 44 featured literary work" />
            <div className="page44-overlay"></div>

            <div className="page44-content">
              <span className="page44-eyebrow">A SPECIAL FEATURE</span>
              <h2>Page 44</h2>
              <p>
                Some stories are hidden between the lines. Some pages are meant to remain a mystery.
              </p>
              <span className="page44-button">Discover Page 44 ↗</span>
            </div>

            <button
              type="button"
              className="page44-hit-area"
              aria-label="Open Page 44"
              onClick={() => onOpen(page44)}
            ></button>
          </div>
        </article>
      )}
    </section>
  );
}

export default FeaturedSection;