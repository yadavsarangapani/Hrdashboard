import EmployeeForm from "../components/employees/EmployeeForm";
import { useEmployees } from "../context/EmployeeContext";
import { useNavigate } from "react-router-dom";

export default function AddEmployee() {
  const { addEmployee } = useEmployees();
  const navigate = useNavigate();

  const handleSubmit = (data) => {
    addEmployee({ ...data, id: Date.now().toString() });
    navigate("/employees");
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <EmployeeForm
        initialData={{ name: "", department: "", status: "Active" }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}