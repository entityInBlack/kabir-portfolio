import { Link } from 'react-router-dom';
import BackButton from './BackButton.jsx';

// The title banner at the top of a page. With "backTo" it also has a Back button.
export default function PageTitle({ title, subtitle, breadcrumb, backTo }) {
  return (
    <section className="page-title-section">
      <div className="container">
        {backTo && <div className="mb-4 text-start"><BackButton fallback={backTo} /></div>}
        <h1 className="section-title fade-up fade-up-1">{title}</h1>
        <p className="fade-up fade-up-2">{subtitle}</p>
        <p className="breadcrumb-nav fade-up fade-up-3">
          <Link to="/">Home</Link> &nbsp;/&nbsp; {breadcrumb}
        </p>
      </div>
    </section>
  );
}
