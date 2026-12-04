import { Link, Outlet } from 'react-router-dom';
import LiveClock from './LiveClock.jsx';
import useScrollToTop from '../hooks/useScrollToTop.js';

// The admin pages show only the time in the footer clock.
const formatTime = () => new Date().toLocaleTimeString();

// The menu and footer shared by all admin pages.
export default function AdminLayout() {
  useScrollToTop();

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Kabir</Link>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="footer text-white">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-12 text-center">
              <p className="mb-0">
                &copy; {new Date().getFullYear()} Kabir. All rights reserved. &nbsp;|&nbsp;{' '}
                <LiveClock format={formatTime} />
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
