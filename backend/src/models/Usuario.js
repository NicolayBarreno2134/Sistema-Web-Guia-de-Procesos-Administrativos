import { Schema, model } from "mongoose";

const usuarioSchema = new Schema({
    nombre: { type: String, required: true, trim: true },
    apellido: { type: String, required: true, trim: true },
    direccion: { type: String, required: true, trim: true },
    celular: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    password: { type: String, required: true, select: false },
    avatarURL: { type: String, default: null },
    avatarID: { type: String, default: null },
    registradoPor: {
        type: Schema.Types.ObjectId,
        ref: "Administrador",
        required: true
    }
}, {
    timestamps: true
});

export default model("Usuario", usuarioSchema);
