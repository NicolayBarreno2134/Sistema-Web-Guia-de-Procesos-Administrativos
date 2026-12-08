import { useSyncExternalStore } from "react";
import { actualizarAdminSesion, obtenerAdmin } from "./storeAuth";

let perfilActual = obtenerAdmin();
const suscriptores = new Set();

export const obtenerPerfil = () => perfilActual;

export const guardarPerfil = (perfil) => {
    perfilActual = perfil;
    actualizarAdminSesion(perfil);
    suscriptores.forEach((suscriptor) => suscriptor());
};

export const usePerfil = () => useSyncExternalStore(
    (suscribir) => {
        suscriptores.add(suscribir);
        return () => suscriptores.delete(suscribir);
    },
    obtenerPerfil,
    () => null
);
