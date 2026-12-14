import { Link } from "react-router-dom";
import { SITE_NAME } from "../config.js";

export default function Header({ hasUpdates }) {
  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Link className="mark" to="/">
          {SITE_NAME}
        </Link>
        <nav className="nav" aria-label="Primary">
          {hasUpdates ? <a href="/#updates">Updates</a> : null}
          <a href="/#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
