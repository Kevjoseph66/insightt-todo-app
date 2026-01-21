import mongoose, { Schema, Document, Types } from 'mongoose';
import { Task } from '@app/shared';

// 1. Omitimos 'userId' de la definición de Zod porque Zod piensa que es string,
// pero Mongoose necesita que sea Types.ObjectId.
export interface ITaskDocument extends Omit<Task, 'id' | '_id' | 'userId'>, Document {
    userId: Types.ObjectId; // Sobrescribimos el tipo aquí
    createdAt: Date;
    updatedAt: Date;
}
const TaskSchemaMongoose = new Schema<ITaskDocument>({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        enum: ['PENDING', 'IN_PROGRESS', 'DONE', 'ARCHIVED'],
        default: 'PENDING',
        index: true // Indexamos para filtrar rápido por estado
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User', // Relación con el modelo User
        required: true,
        index: true // Vital: Todas las queries serán "Dame las tareas de ESTE usuario"
    }
}, {
    timestamps: true, // createdAt, updatedAt
    optimisticConcurrency: true // Mongoose lanzará error si hay conflicto de versiones
});

// Método estático opcional para lógica de negocio futura (ej: buscar por dueño)
TaskSchemaMongoose.statics.findByOwner = function (userId: string) {
    return this.find({ userId });
};

const TaskModel = mongoose.model<ITaskDocument>('Task', TaskSchemaMongoose);

export default TaskModel;