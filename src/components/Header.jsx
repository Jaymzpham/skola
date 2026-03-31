import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <Link to="/" className="header-logo">Min sida</Link>
      <nav className="header-nav">
        <Link to="/om-mig" className="nav-lank">Om mig</Link>
        <a href="/#projekt" className="nav-lank">Projekt</a>
        <Link to="/kontakt" className="nav-lank">Kontakt</Link>
      </nav>
    </header>
  );
}

export default Header;
