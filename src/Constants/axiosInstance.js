import axios from "axios";
import store from "../store/store";

const apiUrl = import.meta.env.VITE_APP_API_URL
  ? import.meta.env.VITE_APP_API_URL
  : "http://localhost:3005/api/dtd";

const ApiInstance = axios.create({
  baseURL: apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

ApiInstance.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const { access_token, isLoggedIn } = state.user;
    if (access_token && isLoggedIn) {
      config.headers["Authorization"] = `Bearer ${access_token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default ApiInstance;
