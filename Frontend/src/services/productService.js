import axiosClient from "../api/axiosClient";
import adminAxiosClient from "../api/adminAxiosClient";

// Maps 1:1 to FlowerShop.API/Controllers/ProductsController.cs

const productService = {
  // Public: only available bouquets (customer site)
  getAll: () => axiosClient.get("/products").then((res) => res.data),

  // Admin: every bouquet including hidden/unavailable ones
  getAllForAdmin: () =>
    adminAxiosClient.get("/products", { params: { all: true } }).then((res) => res.data),

  getById: (id) => axiosClient.get(`/products/${id}`).then((res) => res.data),

  create: (payload) => adminAxiosClient.post("/products", payload).then((res) => res.data),

  update: (id, payload) => adminAxiosClient.put(`/products/${id}`, payload).then((res) => res.data),

  remove: (id) => adminAxiosClient.delete(`/products/${id}`).then((res) => res.data),
};

export default productService;
