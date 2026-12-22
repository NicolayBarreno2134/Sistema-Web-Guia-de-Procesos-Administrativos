import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import api from "../services/api";
import FormUsuario from "../components/usuarios/FormUsuario";

const AvatarUsuario = ({ usuario, destacado = false }) => {
    const [imagenFallida, setImagenFallida] = useState(false);
    const iniciales = [usuario.nombre, usuario.apellido]
        .filter(Boolean)
        .map((nombre) => nombre.charAt(0).toUpperCase())
        .join("") || "U";
    const tamano = destacado ? "h-20 w-20 text-xl" : "h-12 w-12 text-sm";

    if (usuario.avatarURL && !imagenFallida) {
        return <img
            src={usuario.avatarURL}
            alt={`Avatar de ${usuario.nombre} ${usuario.apellido}`}
            onError={() => setImagenFallida(true)}
            className={`${tamano} shrink-0 rounded-full border border-slate-200 object-cover`}
        />;
    }

    return <span aria-label="Sin imagen de perfil" className={`${tamano} flex shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-900`}>
        {iniciales}
    </span>;
};

AvatarUsuario.propTypes = {
    usuario: PropTypes.object.isRequired,
    destacado: PropTypes.bool
};

const UsuariosRegistrados = () => {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        let activo = true;

        api.get("/usuarios")
            .then(({ data }) => {
                if (!Array.isArray(data?.usuarios)) throw new Error("Respuesta inesperada");
                if (activo) setUsuarios(data.usuarios);
            })
            .catch(() => {
                if (activo) setError("No se pudieron cargar los usuarios. Revisa la conexión e intenta nuevamente.");
            })
            .finally(() => {
                if (activo) setCargando(false);
            });

        return () => { activo = false; };
    }, [intento]);

    const reintentar = () => {
        setCargando(true);
        setError("");
        setIntento((actual) => actual + 1);
    };

    const reciente = usuarios[0];

    return <main className="min-h-screen bg-slate-50 text-slate-800">
        <div className="mx-auto max-w-5xl px-6 py-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">Panel de usuarios</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Usuarios registrados</h1>
            <p className="mt-2 text-slate-600">Consulta los registros y sus imágenes de perfil.</p>

            <section className="mt-8">
                <FormUsuario />
            </section>

            {cargando && <p role="status" className="mt-8 text-slate-600">Cargando usuarios...</p>}
            {error && <div role="alert" className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 text-red-800">
                <p>{error}</p>
                <button type="button" onClick={reintentar} className="mt-3 rounded-lg border border-red-300 px-4 py-2 font-semibold hover:bg-red-100">Reintentar</button>
            </div>}

            {!cargando && !error && !reciente && <p className="mt-8 rounded-xl border border-slate-200 bg-white p-6 text-slate-600">Todavía no hay usuarios registrados.</p>}

            {!cargando && !error && reciente && <>
                <section aria-labelledby="ultimo-registro" className="mt-8 rounded-xl border border-emerald-200 bg-white p-6 shadow-sm">
                    <h2 id="ultimo-registro" className="text-lg font-semibold text-slate-950">Último registro</h2>
                    <div className="mt-4 flex items-center gap-4">
                        <AvatarUsuario key={reciente.avatarURL || "sin-imagen"} usuario={reciente} destacado />
                        <div className="min-w-0">
                            <p className="break-words text-xl font-semibold text-slate-950">{reciente.nombre} {reciente.apellido}</p>
                            <p className="break-all text-slate-600">{reciente.email}</p>
                            <p className="mt-1 text-sm text-emerald-800">Usuario</p>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="listado-usuarios" className="mt-8">
                    <h2 id="listado-usuarios" className="text-xl font-semibold text-slate-950">Listado de verificación</h2>
                    <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-sm">
                        {usuarios.map((usuario) => <li key={usuario._id} className="flex items-center gap-4 p-4">
                            <AvatarUsuario key={usuario.avatarURL || "sin-imagen"} usuario={usuario} />
                            <div className="min-w-0">
                                <p className="break-words font-semibold text-slate-900">{usuario.nombre} {usuario.apellido}</p>
                                <p className="break-all text-sm text-slate-600">{usuario.email}</p>
                            </div>
                        </li>)}
                    </ul>
                </section>
            </>}
        </div>
    </main>;
};

export default UsuariosRegistrados;
