import { create } from "zustand";
import api from "./api";
import { actualizarAdminSesion } from "./storeAuth";

const storeProfile = create((set, get) => ({
    user: null,
    loading: false,
    error: null,
    setUser: (user) => {
        set({ user, error: null });
        if (user) actualizarAdminSesion(user);
    },
    cleanUser: () => set({ user: null, loading: false, error: null }),
    profile: async () => {
        const token = localStorage.getItem("auth-token");
        let tokenValue = null;
        try {
            tokenValue = JSON.parse(token)?.state?.token || null;
        } catch {
            tokenValue = null;
        }

        if (!tokenValue) {
            get().cleanUser();
            return null;
        }

        set({ loading: true, error: null });
        try {
            // api.baseURL already points to VITE_BACKEND_URL (normally ending in /api).
            const { data } = await api.get("/perfil");
            const user = data?.administrador ?? null;
            get().setUser(user);
            set({ loading: false, error: null });
            return user;
        } catch (error) {
            set({ loading: false, error: error.response?.data?.msg || "No se pudo cargar el perfil" });
            return null;
        }
    }
}));

export default storeProfile;

// Kept for existing callers while the profile screens use the Zustand hook directly.
export const guardarPerfil = (user) => storeProfile.getState().setUser(user);
