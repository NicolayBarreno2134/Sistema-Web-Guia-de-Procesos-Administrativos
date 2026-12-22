import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { v2 as cloudinary } from "cloudinary";
import fileUpload from "express-fileupload";
import connectDatabase from "./config/database.js";
import pasosRoutes from "./routes/pasosRoutes.js";
import administradorRoutes from "./routes/administrador_routes.js";
import loginRoutes from "./routes/login_routes.js";
import usuarioRoutes from "./routes/usuario_routes.js";

dotenv.config();
const app = express();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp"
}));

app.use(async (req, res, next) => {
    try {
        await connectDatabase();
        next();
    } catch (error) {
        res.status(500).json({ msg: "Error de conexión con la base de datos", detalle: error.message });
    }
});

app.set("port", process.env.PORT || 3000);

app.get("/", (req, res) => res.send("API Smart - Sistema Guía Administrativo"));
app.use("/api/pasos", pasosRoutes);
app.use("/api", administradorRoutes);
app.use("/api", loginRoutes);
app.use("/api/usuario", usuarioRoutes);

app.use((req, res) => res.status(404).json({ msg: "Endpoint no encontrado - 404" }));

export default app;
