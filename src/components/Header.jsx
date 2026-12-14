import { Link } from "react-router-dom";
import { SITE_NAME } from "../config.js";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Link className="mark" to="/">
          {SITE_NAME}
        </Link>
        <nav className="nav" aria-label="Primary">
          <a href="/#work">Work</a>
          <a href="/#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
