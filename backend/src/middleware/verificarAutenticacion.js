import jwt from "jsonwebtoken";
import Administrador from "../models/Administrador.js";

const verificarAutenticacion = async (req, res, next) => {
    const authorization = req.headers.authorization;
    const token = /^Bearer\s+(\S+)$/i.exec(authorization || "")?.[1];

    if (!token) {
        return res.status(401).json({ msg: "Debes iniciar sesión para continuar" });
    }
    if (!process.env.JWT_SECRET) {
        return res.status(500).json({ msg: "El servidor no tiene configurado JWT_SECRET" });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const administrador = await Administrador.findById(payload.id || payload.sub).select("-password -token");
        if (!administrador) {
            return res.status(401).json({ msg: "La sesión no es válida o la cuenta está desactivada" });
        }
        if (!administrador.status || !administrador.confirmEmail) {
            return res.status(403).json({ msg: "La cuenta está desactivada o no ha sido confirmada" });
        }
        req.admin = administrador;
        return next();
    } catch {
        return res.status(401).json({ msg: "La sesión expiró o no es válida" });
    }
};

export default verificarAutenticacion;
