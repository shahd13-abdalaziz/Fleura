import axiosClient from "../api/axiosClient";
import customerAxiosClient from "../api/customerAxiosClient";

// Maps 1:1 to FlowerShop.API/Controllers/CustomersController.cs

const customerAuthService = {
  register: (name, phone, email, password) =>
    axiosClient.post("/customers/register", { name, phone, email, password }).then((res) => res.data),

  login: (phone, password) =>
    axiosClient.post("/customers/login", { phone, password }).then((res) => res.data),

  // Requires the customer to be logged in (JWT attached automatically)
  getMyOrders: () => customerAxiosClient.get("/customers/me/orders").then((res) => res.data),
};

export default customerAuthService;
