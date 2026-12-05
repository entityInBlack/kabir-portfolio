import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import usePageScroll from '../hooks/usePageScroll.js';

// The menu and footer shared by all public pages. Each page appears in <Outlet />.
export default function Layout() {
  usePageScroll();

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
