import { Router } from "express";
import { registrarUsuario } from "../controllers/usuario_controller.js";
import verificarAutenticacion from "../middleware/verificarAutenticacion.js";

const router = Router();

router.post("/registro", verificarAutenticacion, registrarUsuario);

export default router;