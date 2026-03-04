import React, { useState } from "react";
import { useEmployees } from "../context/EmployeeContext";
import Charts from "../components/dashboard/Charts";

export default function Dashboard() {
  const { employees } = useEmployees();
  const [darkMode, setDarkMode] = useState(false);

  const active = employees.filter(e => e.status === "Active").length;
  const onLeave = employees.filter(e => e.status === "On Leave").length;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          padding: "8px 15px",
          marginBottom: "20px",
          borderRadius: "6px",
          border: "none",
          background: darkMode ? "#444" : "#000",
          color: "#fff",
        }}
      >
        Toggle Dark Mode
      </button>

      <div style={{ display: "flex", gap: "30px" }}>
        <div>Total: {employees.length}</div>
        <div>Active: {active}</div>
        <div>On Leave: {onLeave}</div>
      </div>

      <Charts darkMode={darkMode} />
    </div>
  );
}