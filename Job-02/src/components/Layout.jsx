import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import useScrollToTop from '../hooks/useScrollToTop.js';

// The menu and footer shared by all public pages. Each page appears in <Outlet />.
export default function Layout() {
  useScrollToTop();

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
