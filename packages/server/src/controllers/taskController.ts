import { Request, Response } from 'express';
import TaskModel from '../models/Task';
import UserModel from '../models/User';
import { CreateTaskSchema, UpdateTaskSchema } from '@app/shared';
import colors from 'colors';

// MÁQUINA DE ESTADOS (Definición estricta según el PDF)
const VALID_TRANSITIONS: Record<string, string[]> = {
    'PENDING': ['IN_PROGRESS', 'DONE'],
    'IN_PROGRESS': ['DONE', 'PENDING'],
    'DONE': ['ARCHIVED'],
    'ARCHIVED': []
};

// --- OBTENER TAREAS (GET) ---
// (Tu lógica estaba perfecta, la mantenemos igual)
export const getTasks = async (req: Request, res: Response) => {
    try {
        const auth0Id = (req as any).auth?.payload?.sub;
        const user = await UserModel.findOne({ auth0Id });

        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

        const tasks = await TaskModel.find({ userId: user._id }).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (error) {
        console.error(colors.red('Error obteniendo tareas:'), error);
        res.status(500).json({ error: 'Error interno' });
    }
};

// --- CREAR TAREA (POST) ---
// (Tu lógica estaba perfecta, la mantenemos igual)
export const createTask = async (req: Request, res: Response) => {
    try {
        const auth0Id = (req as any).auth?.payload?.sub;
        const user = await UserModel.findOne({ auth0Id });

        if (!user) return res.status(404).json({ error: 'Usuario no sincronizado' });

        const taskData = CreateTaskSchema.parse(req.body);

        const task = new TaskModel({
            ...taskData,
            userId: user._id
        });

        await task.save();
        res.status(201).json(task);

    } catch (error: any) {
        if (error.issues) return res.status(400).json({ error: error.issues });
        res.status(500).json({ error: 'Error interno' });
    }
};

// --- ACTUALIZAR TAREA (PUT) ---
// (Aquí INTEGRAMOS la lógica de validación de estados que te faltaba)
export const updateTask = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const auth0Id = (req as any).auth?.payload?.sub;

        // Validamos input básico
        const updateData = UpdateTaskSchema.parse(req.body);

        const user = await UserModel.findOne({ auth0Id });
        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

        // Buscamos la tarea actual
        const task = await TaskModel.findOne({ _id: id, userId: user._id });
        if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });

        // --- REGLAS DE NEGOCIO ESTRICTAS ---

        // 1. Bloqueo de edición si ya está DONE
        if (task.status === 'DONE') {
            // Si intenta cambiar algo que NO sea el título, error.
            if (updateData.description || (updateData.status && updateData.status !== 'DONE' && updateData.status !== 'ARCHIVED')) {
                // Excepción: Permitimos cambiar status a 'ARCHIVED' si está en el flujo
                if (updateData.status !== 'ARCHIVED') {
                    return res.status(400).json({ error: 'Solo se puede editar el título de una tarea completada.' });
                }
            }
        }

        // 2. Validación de Transición de Estados
        if (updateData.status && updateData.status !== task.status) {
            const allowedTransitions = VALID_TRANSITIONS[task.status] || [];
            if (!allowedTransitions.includes(updateData.status)) {
                return res.status(400).json({
                    error: `Transición inválida: No puedes pasar de ${task.status} a ${updateData.status}`
                });
            }
            task.status = updateData.status;
        }

        if (updateData.title) task.title = updateData.title;
        if (updateData.description) task.description = updateData.description;

        await task.save();
        res.json(task);

    } catch (error: any) {
        if (error.name === 'VersionError') return res.status(409).json({ error: 'Conflicto de edición' });
        if (error.issues) return res.status(400).json({ error: error.issues });
        res.status(500).json({ error: 'Error interno' });
    }
};

// --- MARK AS DONE (PATCH) --- 
// ¡NUEVO! Requisito obligatorio del PDF (Idempotente)
export const markAsDone = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const auth0Id = (req as any).auth?.payload?.sub;

        const user = await UserModel.findOne({ auth0Id });
        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

        const task = await TaskModel.findOne({ _id: id, userId: user._id });
        if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });

        // IDEMPOTENCIA: Si ya está DONE, devolvemos OK sin error y sin cambios
        if (task.status === 'DONE') {
            return res.json(task);
        }

        // Validación: No revivir archivadas
        if (task.status === 'ARCHIVED') {
            return res.status(400).json({ error: 'No puedes completar una tarea archivada' });
        }

        task.status = 'DONE';
        await task.save();

        console.log(colors.blue(`Tarea completada: ${task.title}`));
        res.json(task);

    } catch (error) {
        console.error(colors.red('Error en markAsDone:'), error);
        res.status(500).json({ error: 'Error interno' });
    }
};

// --- ELIMINAR TAREA (DELETE) ---
export const deleteTask = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const auth0Id = (req as any).auth?.payload?.sub;
        const user = await UserModel.findOne({ auth0Id });

        if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

        const deletedTask = await TaskModel.findOneAndDelete({ _id: id, userId: user._id });

        if (!deletedTask) return res.status(404).json({ error: 'Tarea no encontrada' });

        res.json({ message: 'Tarea eliminada correctamente', id });

    } catch (_error) {
        res.status(500).json({ error: 'Error interno' });
    }
};