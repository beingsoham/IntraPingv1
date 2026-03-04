import '../styles/role.css';

export default function RoleCard({ title, description, onClick }) {
  return (
    <div className="role-card" onClick={onClick}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
