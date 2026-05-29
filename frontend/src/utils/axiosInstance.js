import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:5000",
});

// ✅ AUTO ADD TOKEN TO EVERY REQUEST
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ✅ HANDLE 401 (AUTO LOGOUT)
instance.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default instance;