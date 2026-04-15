import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <nav className="footer-nav">
        <Link to="/om-mig" className="footer-lank">Om mig</Link>
        <Link to="/om-projekt" className="footer-lank">Projekt</Link>
        <Link to="/kontakt" className="footer-lank">Kontakt</Link>
      </nav>
      <p>© 2026 Min Portfolio</p>
    </footer>
  );
}

export default Footer;
