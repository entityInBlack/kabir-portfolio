// The small line, title and gold divider at the top of a section of the main page.
export default function SectionHeading({ eyebrow, title }) {
  return (
    <>
      <p className="section-eyebrow text-center">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      <div className="section-divider"></div>
    </>
  );
}
