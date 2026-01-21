import { Router } from 'express';
import authRoutes from './routes/authRoutes';
import taskRoutes from './routes/taskRoutes';

const router = Router();


// Endpoint de salud (Health Check)
router.get('/health', (req, res) => {
    res.json({ status: 'ok', msg: 'API funcionando correctamente' });
});


// Rutas de Autenticación
router.use('/api/auth', authRoutes);

/**
 * Aquí importaremos tus rutas futuras:
 **/
router.use('/api/tasks', taskRoutes);

export default router;