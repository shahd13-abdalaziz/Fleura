import axios from "axios";

// Single axios instance used by every service. Base URL comes from
// .env (VITE_API_URL) so switching between local/staging/prod is
// just an environment variable change, not a code change.
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the admin's JWT (if logged in) to every outgoing request.
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("flowershop_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the token expired/invalid (401) on an admin request, clear it and
// send the admin back to login instead of failing silently.
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && window.location.pathname.startsWith("/admin")) {
      localStorage.removeItem("flowershop_token");
      localStorage.removeItem("flowershop_admin");
      window.location.href = "/admin/login";
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
