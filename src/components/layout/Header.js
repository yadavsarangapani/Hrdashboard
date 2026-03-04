import { useAuth } from "../../context/AuthContext";

export default function Header() {
  const { role, setRole } = useAuth();

  return (
    <div className="header">
      <h3>Employee Dashboard</h3>
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option>Admin</option>
        <option>HR Executive</option>
        <option>Viewer</option>
      </select>
    </div>
  );
}