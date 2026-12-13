import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("sharvi_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Unable to complete request. Please try again.";
    return Promise.reject(new Error(message));
  }
);

export const settingsApi = {
  get: () => api.get("/settings").then((r) => r.data.data),
  update: (data) => api.put("/settings", data).then((r) => r.data.data),
};

export const servicesApi = {
  list: (params) => api.get("/services", { params }).then((r) => r.data.data),
  listAdmin: () => api.get("/services/admin/all").then((r) => r.data.data),
  getOne: (identifier) => api.get(`/services/${identifier}`).then((r) => r.data.data),
  create: (data) => api.post("/services", data).then((r) => r.data.data),
  update: (id, data) => api.put(`/services/${id}`, data).then((r) => r.data.data),
  remove: (id) => api.delete(`/services/${id}`).then((r) => r.data),
};

export const portfolioApi = {
  list: (params) => api.get("/portfolio", { params }).then((r) => r.data.data),
  listAdmin: () => api.get("/portfolio/admin/all").then((r) => r.data.data),
  getOne: (identifier) => api.get(`/portfolio/${identifier}`).then((r) => r.data.data),
  create: (data) => api.post("/portfolio", data).then((r) => r.data.data),
  update: (id, data) => api.put(`/portfolio/${id}`, data).then((r) => r.data.data),
  remove: (id) => api.delete(`/portfolio/${id}`).then((r) => r.data),
};

export const blogApi = {
  list: (params) => api.get("/blog", { params }).then((r) => r.data.data),
  listAdmin: () => api.get("/blog/admin/all").then((r) => r.data.data),
  getOne: (identifier) => api.get(`/blog/${identifier}`).then((r) => r.data.data),
  create: (data) => api.post("/blog", data).then((r) => r.data.data),
  update: (id, data) => api.put(`/blog/${id}`, data).then((r) => r.data.data),
  remove: (id) => api.delete(`/blog/${id}`).then((r) => r.data),
};

export const testimonialsApi = {
  list: (params) => api.get("/testimonials", { params }).then((r) => r.data.data),
  listAdmin: () => api.get("/testimonials/admin/all").then((r) => r.data.data),
  create: (data) => api.post("/testimonials", data).then((r) => r.data.data),
  update: (id, data) => api.put(`/testimonials/${id}`, data).then((r) => r.data.data),
  remove: (id) => api.delete(`/testimonials/${id}`).then((r) => r.data),
};

export const pricingApi = {
  list: () => api.get("/pricing").then((r) => r.data.data),
  listAdmin: () => api.get("/pricing/admin/all").then((r) => r.data.data),
  create: (data) => api.post("/pricing", data).then((r) => r.data.data),
  update: (id, data) => api.put(`/pricing/${id}`, data).then((r) => r.data.data),
  remove: (id) => api.delete(`/pricing/${id}`).then((r) => r.data),
};

export const leadsApi = {
  submit: (data) => api.post("/leads", data).then((r) => r.data),
  list: (params) => api.get("/leads", { params }).then((r) => r.data.data),
  stats: () => api.get("/leads/stats").then((r) => r.data.data),
  update: (id, data) => api.patch(`/leads/${id}`, data).then((r) => r.data.data),
  remove: (id) => api.delete(`/leads/${id}`).then((r) => r.data),
};

export const authApi = {
  login: (credentials) => api.post("/auth/login", credentials).then((r) => r.data),
  me: () => api.get("/auth/me").then((r) => r.data.user),
};

export const uploadApi = {
  image: (file, folder = "sharvi-digital") => {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("folder", folder);
    return api
      .post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((r) => r.data.data);
  },
};

export default api;
