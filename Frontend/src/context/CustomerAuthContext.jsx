import { createContext, useContext, useEffect, useState } from "react";
import customerAuthService from "../services/customerAuthService";

const CustomerAuthContext = createContext(null);

const TOKEN_KEY = "flowershop_customer_token";
const CUSTOMER_KEY = "flowershop_customer";

export function CustomerAuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(CUSTOMER_KEY);
    const token = localStorage.getItem(TOKEN_KEY);
    if (saved && token) {
      setCustomer(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  const persistSession = (result) => {
    // result shape (CustomerAuthResultDto): { token, customerId, name, phone, expiresAt }
    localStorage.setItem(TOKEN_KEY, result.token);
    localStorage.setItem(
      CUSTOMER_KEY,
      JSON.stringify({ id: result.customerId, name: result.name, phone: result.phone })
    );
    setCustomer({ id: result.customerId, name: result.name, phone: result.phone });
  };

  const register = async (name, phone, email, password) => {
    const result = await customerAuthService.register(name, phone, email, password);
    persistSession(result);
    return result;
  };

  const login = async (phone, password) => {
    const result = await customerAuthService.login(phone, password);
    persistSession(result);
    return result;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CUSTOMER_KEY);
    setCustomer(null);
  };

  return (
    <CustomerAuthContext.Provider value={{ customer, isAuthenticated: !!customer, loading, register, login, logout }}>
      {children}
    </CustomerAuthContext.Provider>
  );
}

export function useCustomerAuth() {
  const ctx = useContext(CustomerAuthContext);
  if (!ctx) throw new Error("useCustomerAuth must be used inside <CustomerAuthProvider>");
  return ctx;
}
