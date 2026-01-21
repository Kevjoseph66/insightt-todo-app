import request from 'supertest';
import app from '../server'; // Importamos tu app Express
import Task from '../models/Task';
import User from '../models/User';
import mongoose from 'mongoose';

// --- MOCKS (Simulaciones) ---

// 1. Mock de Auth0: Simulamos que SIEMPRE hay un usuario logueado
jest.mock('express-oauth2-jwt-bearer', () => ({
    auth: () => (req: any, res: any, next: any) => {
        req.auth = { payload: { sub: 'auth0|123456' } }; // Fake Auth0 ID
        next();
    }
}));

// 2. Mock de la conexión a DB para que no intente conectarse de verdad
jest.mock('../config/db', () => ({
    connectDB: jest.fn()
}));

// 3. Mock de los Modelos de Mongoose (Para no necesitar Mongo corriendo)
// Esto intercepta las llamadas a Task.find, save, etc.
jest.mock('../models/Task');
jest.mock('../models/User');

describe('Task Controller Logic', () => {

    // Datos de prueba falsos
    const mockUserId = new mongoose.Types.ObjectId();
    const mockTaskId = new mongoose.Types.ObjectId();

    const mockUser = {
        _id: mockUserId,
        auth0Id: 'auth0|123456',
        email: 'test@test.com'
    };

    const mockTask = {
        _id: mockTaskId,
        title: 'Test Task',
        status: 'PENDING',
        userId: mockUserId,
        save: jest.fn().mockResolvedValue(true) // Simulamos el .save()
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('POST /api/tasks - Debería crear una tarea nueva', async () => {
        // Simulamos que UserModel.findOne encuentra al usuario
        (User.findOne as jest.Mock).mockResolvedValue(mockUser);

        // Simulamos que el guardado funciona
        // (Task as any).mockImplementation(() => mockTask); 

        const res = await request(app)
            .post('/api/tasks')
            .send({ title: 'Nueva Tarea Unit Testing' });

        // Validamos que responda 201 Created
        expect(res.statusCode).toEqual(201);
        // Validamos que haya intentado buscar al usuario
        expect(User.findOne).toHaveBeenCalledWith({ auth0Id: 'auth0|123456' });
    });

    test('PATCH /api/tasks/:id/done - Debería marcar una tarea como DONE (Happy Path)', async () => {
        (User.findOne as jest.Mock).mockResolvedValue(mockUser);

        // Simulamos encontrar una tarea PENDING
        (Task.findOne as jest.Mock).mockResolvedValue({
            ...mockTask,
            status: 'PENDING',
            save: jest.fn() // Espiamos el save
        });

        const res = await request(app).patch(`/api/tasks/${mockTaskId}/done`);

        expect(res.statusCode).toEqual(200);
        expect(res.body.status).toBe('DONE');
    });

    test('PATCH /api/tasks/:id/done - IDEMPOTENCIA (Requisito Senior)', async () => {
        (User.findOne as jest.Mock).mockResolvedValue(mockUser);

        // Simulamos que la tarea YA ESTABA DONE
        (Task.findOne as jest.Mock).mockResolvedValue({
            ...mockTask,
            status: 'DONE',
            save: jest.fn()
        });

        const res = await request(app).patch(`/api/tasks/${mockTaskId}/done`);

        // Debe dar 200 OK
        expect(res.statusCode).toEqual(200);
        // ¡IMPORTANTE! No debió cambiar nada ni guardar de nuevo, solo devolverla
        // Validamos que status siga siendo DONE
        expect(res.body.status).toBe('DONE');
    });
});