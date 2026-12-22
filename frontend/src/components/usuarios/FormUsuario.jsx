import { useState } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import InputImagen from "./InputImagen";

const formularioInicial = {
    nombre: "",
    apellido: "",
    direccion: "",
    celular: "",
    email: ""
};

const FormUsuario = () => {
    const [formulario, setFormulario] = useState(formularioInicial);
    const [imagen, setImagen] = useState(null);
    const [versionInput, setVersionInput] = useState(0);
    const [enviando, setEnviando] = useState(false);

    const manejarCambio = (event) => {
        setFormulario((actual) => ({ ...actual, [event.target.name]: event.target.value }));
    };

    const registrar = async (event) => {
        event.preventDefault();
        const datos = new FormData();
        Object.entries(formulario).forEach(([campo, valor]) => datos.append(campo, valor));
        if (imagen) datos.append("imagen", imagen);

        setEnviando(true);
        try {
            const respuesta = await api.post("/usuario/registro", datos, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            toast.success(respuesta.data?.msg || "Usuario registrado correctamente");
            setFormulario(formularioInicial);
            setImagen(null);
            setVersionInput((version) => version + 1);
        } catch (error) {
            toast.error(error.response?.data?.msg || "No se pudo registrar el usuario");
        } finally {
            setEnviando(false);
        }
    };

    return (
        <form onSubmit={registrar} className="mx-auto w-full max-w-xl space-y-4 rounded-xl bg-white p-6 shadow">
            <h1 className="text-xl font-bold text-slate-900">Registrar usuario</h1>
            <label className="block text-sm font-medium">Nombre
                <input name="nombre" value={formulario.nombre} onChange={manejarCambio} required className="mt-1 w-full rounded-md border px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">Apellido
                <input name="apellido" value={formulario.apellido} onChange={manejarCambio} required className="mt-1 w-full rounded-md border px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">Dirección
                <input name="direccion" value={formulario.direccion} onChange={manejarCambio} required className="mt-1 w-full rounded-md border px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">Celular
                <input name="celular" type="tel" value={formulario.celular} onChange={manejarCambio} required className="mt-1 w-full rounded-md border px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">Correo electrónico
                <input name="email" type="email" value={formulario.email} onChange={manejarCambio} required className="mt-1 w-full rounded-md border px-3 py-2" />
            </label>
            <InputImagen key={versionInput} onChange={setImagen} />
            <button type="submit" disabled={enviando} className="w-full rounded-lg bg-emerald-800 px-4 py-2 font-semibold text-white disabled:opacity-50">
                {enviando ? "Registrando..." : "Registrar usuario"}
            </button>
        </form>
    );
};

export default FormUsuario;
