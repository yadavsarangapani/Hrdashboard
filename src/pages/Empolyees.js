import { useEmployees } from "../context/EmployeeContext";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Employees() {
  const { employees, deleteEmployee } = useEmployees();
  const { permissions } = useAuth();

  return (
    <div>
      <h2>Employees</h2>

      {permissions.canAdd && <Link to="/add">Add Employee</Link>}

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.status}</td>
              <td>
                {permissions.canEdit && (
                  <Link to={`/edit/${emp.id}`}>Edit</Link>
                )}
                {permissions.canDelete && (
                  <button onClick={() => deleteEmployee(emp.id)}>
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}