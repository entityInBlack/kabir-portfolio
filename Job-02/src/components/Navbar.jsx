import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
// Bootstrap's script that opens and closes the mobile menu (data-bs-toggle="collapse").
import Collapse from 'bootstrap/js/dist/collapse';
import useSectionOnScreen from '../hooks/useSectionOnScreen.js';
import { navLinks } from '../navLinks.js';

export default function Navbar() {
  const menuRef = useRef(null);
  const { pathname, key } = useLocation();
  const onMainPage = pathname === '/';
  const onScreen = useSectionOnScreen(onMainPage);

  // On other pages the address decides: "/projects/..." highlights Projects, and so on.
  // On the main page, the testimonials have no link of their own; they follow the services.
  let active = pathname.split('/')[1];
  if (onMainPage) active = onScreen === 'testimonials' ? 'service' : onScreen;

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
            {navLinks.map(({ to, section, label }) => (
              <li className="nav-item" key={to}>
                <Link
                  className={section === active ? 'nav-link active' : 'nav-link'}
                  aria-current={section === active ? 'true' : undefined}
                  to={to}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
