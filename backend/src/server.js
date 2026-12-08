import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDatabase from "./config/database.js";
import pasosRoutes from "./routes/pasosRoutes.js";
import administradorRoutes from "./routes/administrador_routes.js";
import loginRoutes from "./routes/login_routes.js";

dotenv.config();
const app = express();

const allowedOrigins = [
    process.env.FRONTEND_URL,
    "https://sistema-web-guia-de-procesos-admini-sepia.vercel.app",
    "http://localhost:5173"
].filter(Boolean);
app.use(cors({ origin: (origin, callback) => callback(null, !origin || allowedOrigins.includes(origin)) }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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

app.use((req, res) => res.status(404).json({ msg: "Endpoint no encontrado - 404" }));

export default app;
