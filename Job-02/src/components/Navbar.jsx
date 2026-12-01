import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
// Bootstrap's script that opens and closes the mobile menu (data-bs-toggle="collapse").
import Collapse from 'bootstrap/js/dist/collapse';
import { navLinks } from '../navLinks.js';

export default function Navbar() {
  const menuRef = useRef(null);
  const { key } = useLocation();

  // Pages change without a reload, so close the mobile menu after each navigation.
  useEffect(() => {
    const menu = menuRef.current;
    if (menu.classList.contains('show')) {
      Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    }
  }, [key]);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Kabir</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav" ref={menuRef}>
          <ul className="navbar-nav ms-auto">
            {navLinks.map(({ to, label }) => (
              <li className="nav-item" key={to}>
                {/* NavLink adds the "active" class to the current page, including its sub-pages. */}
                <NavLink className="nav-link" to={to} end={to === '/'}>{label}</NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
