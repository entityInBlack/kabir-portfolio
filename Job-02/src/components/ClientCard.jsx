export default function ClientCard({ icon, name, work, ...rest }) {
  return (
    <div className="client-card" {...rest}>
      <span className="client-logo">{icon}</span>
      <div className="client-name">{name}</div>
      <div className="client-role">{work}</div>
    </div>
  );
}
