import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5080/api";

const adminAxiosClient = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

adminAxiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("flowershop_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

adminAxiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("flowershop_admin_token");
      localStorage.removeItem("flowershop_admin");
      window.location.href = "/admin/login";
    }
    return Promise.reject(error);
  }
);

export default adminAxiosClient;
