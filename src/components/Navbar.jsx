function Navbar({ theme, toggleTheme, scrollToSection }) {
  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        <img src="/images/nav-logo.png" alt="Lumen Archive" />
      </a>

      <div className="nav-links">
        <a href="#home" onClick={() => scrollToSection("home")}>Home</a>
        <a href="#literature" onClick={() => scrollToSection("literature")}>Literature</a>
        <a href="#featured" onClick={() => scrollToSection("featured")}>Featured</a>
        <a href="#about" onClick={() => scrollToSection("about")}>About</a>
      </div>

      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === "dark" ? "☀" : "☾"}
      </button>
    </nav>
  );
}

export default Navbar;