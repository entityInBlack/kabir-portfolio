import BackButton from './BackButton.jsx';

// The title banner of the project pages. Unlike PageTitle, it has no animation.
export default function PostPageTitle({ title, subtitle, backTo, children }) {
  return (
    <section className="page-title-section">
      <div className="container">
        <div className="mb-4 text-start"><BackButton fallback={backTo} /></div>
        <h1 className="section-title">{title}</h1>
        <p>{subtitle}</p>
        <div className="breadcrumb-nav">{children}</div>
      </div>
    </section>
  );
}
