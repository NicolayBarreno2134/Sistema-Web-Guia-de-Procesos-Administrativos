import mongoose from "mongoose";

let connectionPromise;

const connectDatabase = async () => {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("Falta configurar MONGODB_URI en el archivo .env");
    if (mongoose.connection.readyState === 1) return mongoose;
    if (connectionPromise && mongoose.connection.readyState === 2) return connectionPromise;
    try {
        connectionPromise = mongoose.connect(uri);
        await connectionPromise;
        return mongoose;
    } catch (error) {
        connectionPromise = null;
        if (error.message.includes("ECONNREFUSED")) {
            throw new Error("No hay un servidor MongoDB disponible en la URI configurada. Inicia MongoDB o revisa MONGODB_URI en backend/.env");
        }
        throw error;
    }
};

export default connectDatabase;
