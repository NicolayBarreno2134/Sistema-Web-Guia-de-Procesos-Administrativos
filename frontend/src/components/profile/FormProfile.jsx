import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import storeProfile from "../../services/storeProfile";

const FormProfile = ({ onSave, loading }) => {
    const user = storeProfile((state) => state.user);
    const [form, setForm] = useState({ nombre: "", apellido: "", direccion: "", celular: "", email: "" });
    useEffect(() => {
        if (user) setForm({ nombre: user.nombre || "", apellido: user.apellido || "", direccion: user.direccion || "", celular: user.celular || "", email: user.email || "" });
    }, [user]);
    const cambiar = (event) => setForm((actual) => ({ ...actual, [event.target.name]: event.target.value }));

    return <form onSubmit={(event) => { event.preventDefault(); onSave(form); }} className="space-y-4">
        {[ ["nombre", "Nombre", "text"], ["apellido", "Apellido", "text"], ["direccion", "Dirección", "text"], ["celular", "Celular", "tel"], ["email", "Correo electrónico", "email"] ].map(([name, label, type]) => <label key={name} className="block text-sm font-medium text-slate-700">{label}
            <input name={name} type={type} value={form[name]} onChange={cambiar} required className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>)}
        <button disabled={loading} className="rounded-lg bg-emerald-800 px-4 py-2 font-semibold text-white disabled:opacity-60">{loading ? "Guardando..." : "Guardar perfil"}</button>
    </form>;
};

export default FormProfile;

FormProfile.propTypes = {
    onSave: PropTypes.func.isRequired,
    loading: PropTypes.bool.isRequired
};
