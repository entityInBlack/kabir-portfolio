import { Fragment } from 'react';
import { socialLinks } from '../siteContent.js';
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
            {socialLinks.map((link) => (
              // The spaces keep the gap between the links.
              <Fragment key={link.label}>
                <a href={link.href} target={link.target} rel={link.rel} className="footer-link ms-3">{link.label}</a>{' '}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
