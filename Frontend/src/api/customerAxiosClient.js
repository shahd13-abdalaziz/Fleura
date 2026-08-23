import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5080/api";

const customerAxiosClient = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

customerAxiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("flowershop_customer_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

customerAxiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("flowershop_customer_token");
      localStorage.removeItem("flowershop_customer");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default customerAxiosClient;
