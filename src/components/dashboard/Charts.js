import React, { useRef } from "react";
import { useEmployees } from "../../context/EmployeeContext";
import { Bar, Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Charts({ darkMode }) {
  const { employees } = useEmployees();
  const chartRef = useRef();

  // ===== COUNT STATUS =====
  const active = employees.filter(e => e.status === "Active").length;
  const onLeave = employees.filter(e => e.status === "On Leave").length;
  const inactive = employees.filter(e => e.status === "Inactive").length;

  const statusData = {
    labels: ["Active", "On Leave", "Inactive"],
    datasets: [
      {
        data: [active, onLeave, inactive],
        backgroundColor: ["#4CAF50", "#FF9800", "#F44336"],
      },
    ],
  };

  // ===== COUNT DEPARTMENTS =====
  const departmentCount = {};
  employees.forEach(emp => {
    departmentCount[emp.department] =
      (departmentCount[emp.department] || 0) + 1;
  });

  const deptLabels = Object.keys(departmentCount);
  const deptValues = Object.values(departmentCount);

  const barData = {
    labels: deptLabels,
    datasets: [
      {
        label: "Employees per Department",
        data: deptValues,
        backgroundColor: "#2196F3",
      },
    ],
  };

  const lineData = {
    labels: deptLabels,
    datasets: [
      {
        label: "Department Trend",
        data: deptValues,
        borderColor: "#9C27B0",
        backgroundColor: "rgba(156,39,176,0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const commonOptions = {
    responsive: true,
    animation: {
      duration: 1500,
    },
    plugins: {
      legend: {
        labels: {
          color: darkMode ? "#fff" : "#000",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: darkMode ? "#fff" : "#000" },
      },
      y: {
        ticks: { color: darkMode ? "#fff" : "#000" },
      },
    },
  };

  // ===== DOWNLOAD PDF =====
  const downloadPDF = async () => {
    const canvas = await html2canvas(chartRef.current);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(imgData, "PNG", 10, 10, 190, 0);
    pdf.save("dashboard-charts.pdf");
  };

  return (
    <div
      ref={chartRef}
      style={{
        marginTop: "40px",
        padding: "30px",
        borderRadius: "12px",
        background: darkMode ? "#1e1e1e" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h2>Analytics</h2>

      <button
        onClick={downloadPDF}
        style={{
          marginBottom: "20px",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#2196F3",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Download as PDF
      </button>

      <div style={{ display: "grid", gap: "40px" }}>
        <div>
          <h3>Bar Chart</h3>
          <Bar data={barData} options={commonOptions} />
        </div>

        <div>
          <h3>Line Chart</h3>
          <Line data={lineData} options={commonOptions} />
        </div>

        <div>
          <h3>Pie Chart</h3>
          <Pie data={statusData} options={commonOptions} />
        </div>
      </div>
    </div>
  );
}