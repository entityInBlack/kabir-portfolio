// The centred column below the title on every admin page.
export default function AdminPage({ columnClass, className = '', children }) {
  return (
    <section className={`contact-form-section ${className}`.trim()}>
      <div className="container">
        <div className="row justify-content-center">
          <div className={columnClass}>{children}</div>
        </div>
      </div>
    </section>
  );
}
