import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

/**
 * Attach token to every request
 */
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("ACCESS_TOKEN");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Global response handling
 */
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Unauthorized → logout
    if (error.response?.status === 401) {
      localStorage.removeItem("ACCESS_TOKEN");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
