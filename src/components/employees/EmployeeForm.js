import { useState } from "react";

export default function EmployeeForm({ initialData, onSubmit }) {
  const [form, setForm] = useState(initialData);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        name="department"
        value={form.department}
        onChange={handleChange}
        placeholder="Department"
      />
      <select
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option>Active</option>
        <option>On Leave</option>
        <option>Inactive</option>
      </select>
      <button type="submit">Save</button>
    </form>
  );
}