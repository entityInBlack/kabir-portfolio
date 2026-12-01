import useDocumentTitle from '../hooks/useDocumentTitle.js';

// Temporary page used until the real page is converted to React.
export default function Placeholder({ title, message = 'This page is not converted to React yet.' }) {
  useDocumentTitle(`${title} — Kabir`);

  return (
    <section className="page-title-section">
      <div className="container">
        <h1 className="section-title">{title}</h1>
        <p>{message}</p>
      </div>
    </section>
  );
}
