import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { EmployeeProvider } from "./context/EmployeeContext";

import Layout from "./components/layout/Layout";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Empolyees";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";

function App() {
  return (
    <AuthProvider>
      <EmployeeProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/add" element={<AddEmployee />} />
              <Route path="/edit/:id" element={<EditEmployee />} />
            </Routes>
          </Layout>
        </Router>
      </EmployeeProvider>
    </AuthProvider>
  );
}

export default App;