export default function ProjectTags({ tags, className = '' }) {
  if (!tags?.length) return null;

  return (
    <ul className={`project-tags ${className}`.trim()}>
      {tags.map((tag, i) => <li key={`${tag}-${i}`}>{tag}</li>)}
    </ul>
  );
}
