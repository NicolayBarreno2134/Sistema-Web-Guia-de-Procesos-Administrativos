import Usuario from "../models/Usuario.js";

const listarUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.find()
            .select("nombre apellido email avatarURL avatarID createdAt")
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({ usuarios });
    } catch {
        return res.status(500).json({ msg: "No se pudo obtener el listado de usuarios" });
    }
};

export { listarUsuarios };
