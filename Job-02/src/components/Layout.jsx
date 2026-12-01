import { useEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

// The menu and footer shared by all public pages. Each page appears in <Outlet />.
export default function Layout() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  // Start a newly opened page at the top. "POP" is the browser's back or forward button.
  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, navigationType]);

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
