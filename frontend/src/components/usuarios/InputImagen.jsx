import { useState } from "react";
import PropTypes from "prop-types";

const InputImagen = ({ onChange }) => {
    const [preview, setPreview] = useState(null);

    const manejarCambioImagen = (e) => {
        const archivo = e.target.files?.[0];
        if (!archivo) return;
        if (!archivo.type.startsWith("image/")) {
            alert("Selecciona un archivo de imagen válido.");
            return;
        }
        setPreview(URL.createObjectURL(archivo));
        if (onChange) onChange(archivo);
    };

    return (
        <div>
            <label htmlFor="imagen" className="block text-sm font-medium mb-1">
                Imagen / Avatar (opcional)
            </label>
            <input
                id="imagen"
                type="file"
                accept="image/*"
                onChange={manejarCambioImagen}
                className="block w-full text-sm border rounded p-2"
            />
            {preview && (
                <img
                    src={preview}
                    alt="Vista previa"
                    className="mt-2 h-24 w-24 object-cover rounded border"
                />
            )}
        </div>
    );
};

InputImagen.propTypes = {
    onChange: PropTypes.func
};

export default InputImagen;
