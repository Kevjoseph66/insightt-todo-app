import { z } from 'zod';

// Esquema de Usuario (Lo que viene de Auth0 + datos nuestros)
export const UserSchema = z.object({
    id: z.string().optional(), // ID de Mongo
    email: z.string().email("Email inválido"),
    name: z.string().min(2, "El nombre es muy corto"),
    auth0Id: z.string(), // El ID único que nos manda Auth0 (sub)
    roles: z.array(z.string()).default(['user']), // Por si queremos escalar a admins
    createdAt: z.date().optional(),
    updatedAt: z.date().optional()
});

// Tipo inferido para usar en Front y Back
export type User = z.infer<typeof UserSchema>;

// DTO para crear usuario (a veces no mandamos fecha ni ID)
export const CreateUserDTO = UserSchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true
});

export type CreateUserType = z.infer<typeof CreateUserDTO>;