import { CorsOptions } from 'cors';

export const corsConfig: CorsOptions = {
    origin: function (origin, callback) {
        // Permitir requests sin origen (como Postman o Server-to-Server)
        // Y permitir requests desde tu Frontend (Vite en puerto 5173)
        const whitelist = [
            'http://localhost:5174',
            'http://localhost:3000',
            process.env.FRONTEND_URL
        ];

        if (!origin || whitelist.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Error de CORS: Origen no permitido'));
        }
    },
    credentials: true
};