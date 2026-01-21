import mongoose from 'mongoose';
import colors from 'colors';

export const connectDB = async () => {
    try {
        const { connection } = await mongoose.connect(process.env.MONGO_URI || '');

        const url = `${connection.host}:${connection.port}`;
        console.log(colors.magenta.bold(`MongoDB Conectado en: ${url}`));

    } catch (_error) {
        console.log(colors.red.bold('Error al conectar a MongoDB'));
        // Si no hay DB, la app no sirve, así que salimos
        process.exit(1);
    }
}