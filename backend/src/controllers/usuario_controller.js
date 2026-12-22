import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import Usuario from "../models/Usuario.js";
import subirImagenCloudinary from "../helpers/uploadCloudinary.js";

const camposRequeridos = ["nombre", "apellido", "direccion", "celular", "email"];
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const registrarUsuario = async (req, res) => {
    try {
        const datos = req.body || {};
        const faltanCampos = camposRequeridos.some((campo) => (
            typeof datos[campo] !== "string" || !datos[campo].trim()
        ));

        if (faltanCampos) {
            return res.status(400).json({ msg: "Debes completar todos los campos obligatorios" });
        }

        const email = datos.email.trim().toLowerCase();
        if (!formatoEmail.test(email)) {
            return res.status(400).json({ msg: "Ingresa un correo electrónico válido" });
        }

        const yaExiste = await Usuario.exists({ email });
        if (yaExiste) {
            return res.status(409).json({ msg: "Ya existe un usuario registrado con ese correo" });
        }

        const archivo = req.files?.imagen;
        if (archivo && (Array.isArray(archivo) || !archivo.mimetype?.startsWith("image/"))) {
            return res.status(400).json({ msg: "El archivo adjunto debe ser una imagen válida" });
        }

        let avatarURL = null;
        let avatarID = null;
        if (archivo) {
            const imagen = await subirImagenCloudinary(archivo.tempFilePath, "Usuarios");
            avatarURL = imagen.secure_url;
            avatarID = imagen.public_id;
        }

        const passwordTemporal = `Usr-${randomBytes(2).toString("hex")}`;
        const password = await bcrypt.hash(passwordTemporal, 10);
        const usuario = await Usuario.create({
            nombre: datos.nombre.trim(),
            apellido: datos.apellido.trim(),
            direccion: datos.direccion.trim(),
            celular: datos.celular.trim(),
            email,
            password,
            avatarURL,
            avatarID,
            registradoPor: req.admin._id
        });

        return res.status(201).json({
            msg: "Usuario registrado correctamente",
            usuario: {
                id: usuario._id,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                direccion: usuario.direccion,
                celular: usuario.celular,
                email: usuario.email,
                avatarURL: usuario.avatarURL,
                avatarID: usuario.avatarID,
                registradoPor: usuario.registradoPor
            }
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ msg: "Ya existe un usuario registrado con ese correo" });
        }
        if (error.name === "ValidationError") {
            return res.status(400).json({ msg: "Los datos del usuario no son válidos" });
        }
        console.error("Error al registrar usuario:", error.message);
        return res.status(500).json({ msg: "No se pudo completar el registro del usuario" });
    }
};

export { registrarUsuario };
