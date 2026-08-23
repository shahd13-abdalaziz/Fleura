import axiosClient from "../api/axiosClient";

// Maps 1:1 to FlowerShop.API/Controllers/ProductsController.cs

const productService = {
  // Public: only available bouquets (customer site)
  getAll: () => axiosClient.get("/products").then((res) => res.data),

  // Admin: every bouquet including hidden/unavailable ones
  getAllForAdmin: () =>
    axiosClient.get("/products", { params: { all: true } }).then((res) => res.data),

  getById: (id) => axiosClient.get(`/products/${id}`).then((res) => res.data),

  create: (payload) => axiosClient.post("/products", payload).then((res) => res.data),

  update: (id, payload) => axiosClient.put(`/products/${id}`, payload).then((res) => res.data),

  remove: (id) => axiosClient.delete(`/products/${id}`).then((res) => res.data),
};

export default productService;
