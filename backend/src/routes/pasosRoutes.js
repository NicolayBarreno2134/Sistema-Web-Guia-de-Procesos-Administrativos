import { Router } from "express";
import { actualizarPaso, crearPaso, eliminarPaso, listarPasosPorProceso } from "../controllers/pasosController.js";
import verificarAutenticacion from "../middleware/verificarAutenticacion.js";

const router = Router();
router.get("/proceso/:procesoId", listarPasosPorProceso);
router.post("/", verificarAutenticacion, crearPaso);
router.put("/:id", verificarAutenticacion, actualizarPaso);
router.delete("/:id", verificarAutenticacion, eliminarPaso);

export default router;
