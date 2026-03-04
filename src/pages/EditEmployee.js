import { useParams, useNavigate } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";
import EmployeeForm from "../components/employees/EmployeeForm";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employees, updateEmployee } = useEmployees();

  const emp = employees.find(e => e.id === id);

  const handleSubmit = (data) => {
    updateEmployee(id, data);
    navigate("/employees");
  };

  if (!emp) return <div>Employee Not Found</div>;

  return (
    <div>
      <h2>Edit Employee</h2>
      <EmployeeForm initialData={emp} onSubmit={handleSubmit} />
    </div>
  );
}