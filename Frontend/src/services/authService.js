import axiosClient from "../api/axiosClient";

// Maps 1:1 to FlowerShop.API/Controllers/AuthController.cs

const authService = {
  login: (username, password) =>
    axiosClient.post("/auth/login", { username, password }).then((res) => res.data),
};

export default authService;
