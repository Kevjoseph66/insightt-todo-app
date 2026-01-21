import { z } from 'zod';

// Los estados permitidos según el PDF (Requirement 6)
export const TaskStatus = z.enum(['PENDING', 'IN_PROGRESS', 'DONE', 'ARCHIVED']);

// Tipo nativo de TS extraído del Zod Enum
export type TaskStatusType = z.infer<typeof TaskStatus>;

export const TaskSchema = z.object({
    id: z.string().optional(),
    // MongoDB ID
    _id: z.string().optional(),
    title: z.string().min(3, "El título debe tener al menos 3 letras").max(100),
    description: z.string().optional(),
    status: TaskStatus.default('PENDING'),
    // Solo necesitamos el ID del usuario propietario para relacionar
    userId: z.string().min(1, "El ID de usuario es obligatorio"),
    createdAt: z.date().optional(),
    updatedAt: z.date().optional()
});

export type Task = z.infer<typeof TaskSchema>;

// DTO para crear (frontend no envía ID ni fechas)
export const CreateTaskSchema = TaskSchema.omit({
    id: true,
    _id: true, // No enviamos _id al crear
    userId: true, // El userId lo pone el Backend desde el Token (seguridad)
    createdAt: true,
    updatedAt: true
});

export type CreateTaskDTO = z.infer<typeof CreateTaskSchema>;

// DTO para editar (frontend puede enviar status parcial)
export const UpdateTaskSchema = TaskSchema.partial().omit({
    userId: true, // Nunca dejamos que cambien el dueño
    id: true,
    _id: true
});

export type UpdateTaskDTO = z.infer<typeof UpdateTaskSchema>;