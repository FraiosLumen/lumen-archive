function Hero({ scrollToSection }) {
  return (
    <section className="hero" id="home">
      <div className="hero-image">
        <img src="/images/hero/hero pic.jpg" alt="Lumen Archive atmospheric background" />
      </div>
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-eyebrow">A DIGITAL LITERARY FOLIO</p>
        <h1 className="hero-title">Lumen Archive</h1>
        <p className="hero-subtitle">Where words find their permanence.</p>

        <button className="hero-button" onClick={() => scrollToSection("literature")}>
          Explore the Archive
          <span> ↓ </span>
        </button>
      </div>

      <div className="hero-bottom">
        <span>EST. MMXXVI</span>
        <span>A COLLECTION OF WORDS</span>
      </div>
    </section>
  );
}

export default Hero;