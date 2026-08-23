import axiosClient from "../api/axiosClient";

// Maps 1:1 to FlowerShop.API/Controllers/OrdersController.cs

const orderService = {
  // Public: customer confirms a new order (CreateOrderDto shape)
  create: (payload) => axiosClient.post("/orders", payload).then((res) => res.data),

  // Public: order tracking page — no auth needed, no phone number returned
  track: (id) => axiosClient.get(`/orders/${id}/track`).then((res) => res.data),

  // Admin: list all orders, optionally filtered by status
  // status one of: "Pending" | "Preparing" | "OnTheWay" | "Delivered" | "Cancelled"
  getAll: (status) =>
    axiosClient
      .get("/orders", { params: status ? { status } : {} })
      .then((res) => res.data),

  getById: (id) => axiosClient.get(`/orders/${id}`).then((res) => res.data),

  updateStatus: (id, status) =>
    axiosClient.put(`/orders/${id}/status`, { status }).then((res) => res.data),
};

export default orderService;
