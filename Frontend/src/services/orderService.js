import axiosClient from "../api/axiosClient";
import adminAxiosClient from "../api/adminAxiosClient";
import customerAxiosClient from "../api/customerAxiosClient";

// Maps 1:1 to FlowerShop.API/Controllers/OrdersController.cs

const orderService = {
  // Public/guest OR logged-in customer — customerAxiosClient attaches the
  // customer's JWT automatically if they're logged in (backend then links
  // the order to their account instead of creating a guest record).
  create: (payload) => customerAxiosClient.post("/orders", payload).then((res) => res.data),

  // Public: order tracking page — no auth needed, no phone number returned
  track: (id) => axiosClient.get(`/orders/${id}/track`).then((res) => res.data),

  // Admin: list all orders, optionally filtered by status
  // status one of: "Pending" | "Preparing" | "OnTheWay" | "Delivered" | "Cancelled"
  getAll: (status) =>
    adminAxiosClient
      .get("/orders", { params: status ? { status } : {} })
      .then((res) => res.data),

  getById: (id) => adminAxiosClient.get(`/orders/${id}`).then((res) => res.data),

  updateStatus: (id, status) =>
    adminAxiosClient.put(`/orders/${id}/status`, { status }).then((res) => res.data),
};

export default orderService;
