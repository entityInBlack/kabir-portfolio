import { Link, Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import usePageScroll from '../hooks/usePageScroll.js';

// The menu and footer shared by all public pages. Each page appears in <Outlet />.
export default function Layout() {
  usePageScroll();

  return (
    <>
      <Navbar />
      {/* Takes no height, so the button sits on top of the page just below the menu. */}
      <div className="admin-login">
        <Link className="btn-outline admin-login-link" to="/admin/login">Login as Admin</Link>
      </div>
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
