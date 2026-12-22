import { v2 as cloudinary } from "cloudinary";
import { unlink } from "node:fs/promises";

const subirImagenCloudinary = async (filePath, folder = "Usuarios") => {
    const resultado = await cloudinary.uploader.upload(filePath, { folder });
    await unlink(filePath).catch(() => {});
    return {
        secure_url: resultado.secure_url,
        public_id: resultado.public_id
    };
};

export default subirImagenCloudinary;
