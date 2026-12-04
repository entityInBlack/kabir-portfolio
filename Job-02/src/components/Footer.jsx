import LiveClock from './LiveClock.jsx';

export default function Footer() {
  return (
    <footer className="footer text-white">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} Kabir. All rights reserved. &nbsp;|&nbsp;{' '}
              <LiveClock />
            </p>
          </div>
          <div className="col-md-6 text-end">
            {/* The spaces keep the same gap between links as the old HTML page. */}
            <a href="#" className="footer-link me-3">GitHub</a>{' '}
            <a href="#" className="footer-link me-3">LinkedIn</a>{' '}
            <a href="#" className="footer-link">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
