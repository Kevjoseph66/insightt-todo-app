import { Router } from 'express';
import { createTask, getTasks, updateTask, deleteTask, markAsDone } from '../controllers/taskController';
import { checkAuth } from '../middleware/checkAuth';

const router = Router();

// Todas las rutas protegidas por JWT
router.post('/', checkAuth, createTask);
router.get('/', checkAuth, getTasks);
router.put('/:id', checkAuth, updateTask);
router.delete('/:id', checkAuth, deleteTask);

// REGLA: Ruta específica para la acción (cumple requisito de "Web Service" específico)
router.patch('/:id/done', checkAuth, markAsDone);

export default router;