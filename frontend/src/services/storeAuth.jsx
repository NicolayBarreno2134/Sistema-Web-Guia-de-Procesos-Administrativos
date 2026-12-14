import { create } from "zustand";
import { persist } from "zustand/middleware";

const ADMIN_KEY = "datos_admin";

const storeAuth = create(
    persist(
        (set) => ({
            token: null,
            rol: null,
            setToken: (token) => set({ token }),
            setRol: (rol) => set({ rol }),
            clearToken: () => set({ token: null, rol: null })
        }),
        { name: "auth-token" }
    )
);

export default storeAuth;

export const guardarSesion = (token, admin, rol) => {
    const { setToken, setRol } = storeAuth.getState();
    setToken(token);
    setRol(rol ?? admin?.rol ?? null);
    localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
};

export const obtenerToken = () => storeAuth.getState().token;

export const obtenerAdmin = () => {
    const datos = localStorage.getItem(ADMIN_KEY);
    if (!datos) return null;
    try { return JSON.parse(datos); }
    catch { localStorage.removeItem(ADMIN_KEY); return null; }
};

export const estaAutenticado = () => Boolean(storeAuth.getState().token);

export const cerrarSesion = () => {
    storeAuth.getState().clearToken();
    localStorage.removeItem(ADMIN_KEY);
};

export const actualizarAdminSesion = (admin) => {
    if (admin) localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
};