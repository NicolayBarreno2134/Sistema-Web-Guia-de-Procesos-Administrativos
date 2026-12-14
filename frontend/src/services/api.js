import axios from "axios";
import storeAuth from "./storeAuth";

const api = axios.create({
    baseURL: (import.meta.env.VITE_BACKEND_URL || import.meta.env.VITE_API_URL || (import.meta.env.PROD
        ? "https://sistema-web-guia-de-procesos-admini.vercel.app/api"
        : "http://localhost:3000/api")).replace(/\/+$/, ""),
    headers: { "Content-Type": "application/json" }
});

// Lee el token persistido por Zustand en localStorage ("auth-token")
const leerToken = () => {
    try {
        return JSON.parse(localStorage.getItem("auth-token"))?.state?.token || null;
    } catch {
        return null;
    }
};

api.interceptors.request.use((config) => {
    const token = leerToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

api.interceptors.response.use((response) => response, (error) => {
    if (error.response?.status === 401 && leerToken()) {
        storeAuth.getState().clearToken();
        localStorage.removeItem("datos_admin");
        window.location.assign("/login");
    }
    return Promise.reject(error);
});

export default api;