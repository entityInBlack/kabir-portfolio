import { Link } from 'react-router-dom';

// The title banner at the top of a page.
export default function PageTitle({ title, subtitle, breadcrumb }) {
  return (
    <section className="page-title-section">
      <div className="container">
        <h1 className="section-title fade-up fade-up-1">{title}</h1>
        <p className="fade-up fade-up-2">{subtitle}</p>
        <p className="breadcrumb-nav fade-up fade-up-3">
          <Link to="/">Home</Link> &nbsp;/&nbsp; {breadcrumb}
        </p>
      </div>
    </section>
  );
}
