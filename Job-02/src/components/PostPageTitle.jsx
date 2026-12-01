// The title banner of the Portfolio and Blog pages. Unlike PageTitle, it has no animation.
export default function PostPageTitle({ title, subtitle, children }) {
  return (
    <section className="page-title-section">
      <div className="container">
        <h1 className="section-title">{title}</h1>
        <p>{subtitle}</p>
        <div className="breadcrumb-nav">{children}</div>
      </div>
    </section>
  );
}
