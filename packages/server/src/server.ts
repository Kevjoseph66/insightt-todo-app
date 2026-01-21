import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db';

import router from './router';
import { corsConfig } from './config/cors';
import { apiLogger } from './middleware/logger';

dotenv.config();

// Conectamos a BD antes de iniciar la app
connectDB();

const app = express();

// Configuración de CORS
app.use(cors(corsConfig));

// Leer datos de formularios (JSON)
app.use(express.json());

//
app.use(apiLogger);

// Routing principal
app.use('/', router);

export default app;