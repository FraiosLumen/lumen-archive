function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/images/nav-logo.png" alt="Lumen Archive Logo" />

          <p id = "footer-tagline" 
          style={{letterSpacing: "0.12em"}}> 
            Where words find their permanence.
          </p>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Lumen Archive</p>
        <p className="footer-quote"><i>Scripta manent.</i></p>
      </div>
    </footer>
  );
}

export default Footer;

