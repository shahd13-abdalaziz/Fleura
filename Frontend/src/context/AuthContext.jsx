import { createContext, useContext, useEffect, useState } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

const TOKEN_KEY = "flowershop_admin_token";
const ADMIN_KEY = "flowershop_admin";

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the session on refresh so the admin isn't kicked to login every reload.
  useEffect(() => {
    const savedAdmin = localStorage.getItem(ADMIN_KEY);
    const token = localStorage.getItem(TOKEN_KEY);
    if (savedAdmin && token) {
      setAdmin(JSON.parse(savedAdmin));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const result = await authService.login(username, password);
    // result shape (AuthResultDto): { token, username, fullName, expiresAt }
    localStorage.setItem(TOKEN_KEY, result.token);
    localStorage.setItem(
      ADMIN_KEY,
      JSON.stringify({ username: result.username, fullName: result.fullName })
    );
    setAdmin({ username: result.username, fullName: result.fullName });
    return result;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ADMIN_KEY);
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, isAuthenticated: !!admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
