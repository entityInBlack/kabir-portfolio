export default function ClientCard({ logo, name, role }) {
  return (
    <div className="client-card">
      <span className="client-logo">{logo}</span>
      <div className="client-name">{name}</div>
      <div className="client-role">{role}</div>
    </div>
  );
}
