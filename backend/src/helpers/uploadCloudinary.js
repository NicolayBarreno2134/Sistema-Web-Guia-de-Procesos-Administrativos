import { v2 as cloudinary } from "cloudinary";
import fs from "fs-extra";

const subirImagenCloudinary = async (filePath, folder = "Usuarios") => {
    const resultado = await cloudinary.uploader.upload(filePath, { folder });
    if (fs?.unlink) {
        await fs.unlink(filePath).catch(() => {});
    }
    return {
        secure_url: resultado.secure_url,
        public_id: resultado.public_id
    };
};

export default subirImagenCloudinary;
