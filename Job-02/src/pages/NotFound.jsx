import useDocumentTitle from '../hooks/useDocumentTitle.js';

// Shown for page addresses that do not exist.
export default function NotFound() {
  useDocumentTitle('Page not found — Kabir');

  return (
    <section className="page-title-section">
      <div className="container">
        <h1 className="section-title">Page not found</h1>
        <p>This page does not exist.</p>
      </div>
    </section>
  );
}
