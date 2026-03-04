import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

const ROLES = {
  Admin: { canAdd: true, canEdit: true, canDelete: true },
  "HR Executive": { canAdd: false, canEdit: true, canDelete: false },
  Viewer: { canAdd: false, canEdit: false, canDelete: false }
};

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState("Admin");

  useEffect(() => {
    const saved = localStorage.getItem("role");
    if (saved) setRole(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("role", role);
  }, [role]);

  return (
    <AuthContext.Provider value={{ role, setRole, permissions: ROLES[role] }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);