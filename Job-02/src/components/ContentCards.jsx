import useContent from '../hooks/useContent.js';
import useFadeUp from '../hooks/useFadeUp.js';
import useSkillBars from '../hooks/useSkillBars.js';

// A row of cards from the database. "children" draws one card and puts "fade" on it.
export default function ContentCards({ kind, rowClass = 'row g-4', columnClass, children }) {
  const items = useContent(kind);
  // These cards arrive late, so they get their own fade-in and skill bars.
  useFadeUp(`[data-own-fade="${kind}"]`, items);
  useSkillBars(kind === 'skills' ? items : null);

  if (!items || items.length === 0) {
    return (
      <p className="text-center" style={{ color: 'var(--gray)' }}>
        {items ? 'Nothing to show yet.' : 'Loading…'}
      </p>
    );
  }

  return (
    <div className={rowClass}>
      {items.map((item) => (
        <div className={columnClass} key={item.id || item.name}>
          {children(item, { 'data-own-fade': kind })}
        </div>
      ))}
    </div>
  );
}
