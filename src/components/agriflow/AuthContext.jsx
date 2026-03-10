import React, { createContext, useContext, useState, useEffect } from "react";
import { MOCK_USERS, ROLE_PERMISSIONS } from "./mockData";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("agriflow_user");
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (!found) return { success: false, error: "Invalid email or password." };
    const { password: _, ...safeUser } = found;
    const withPerms = { ...safeUser, permissions: ROLE_PERMISSIONS[safeUser.role] };
    setUser(withPerms);
    localStorage.setItem("agriflow_user", JSON.stringify(withPerms));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("agriflow_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}