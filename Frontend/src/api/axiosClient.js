import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5080/api";

function createClient() {
  return axios.create({
    baseURL,
    headers: { "Content-Type": "application/json" },
  });
}

// Public client — no auth header attached. Used for browsing products,
// guest checkout, order tracking, and the login/register calls themselves.
const axiosClient = createClient();

export default axiosClient;
