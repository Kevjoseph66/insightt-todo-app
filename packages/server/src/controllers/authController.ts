import { Request, Response } from 'express';
import UserModel from '../models/User';
import { UserSchema } from '@app/shared'; // Reusamos tu esquema Zod
import colors from 'colors';

export const syncUser = async (req: Request, res: Response) => {
    try {
        // 1. El guardia (checkAuth) ya puso el ID de Auth0 en req.auth.payload.sub
        // Nota: TypeScript puede quejarse aquí si no extendemos el tipo, 
        // pero por ahora usaremos 'any' o casteo seguro para avanzar rápido.
        const auth0Id = (req as any).auth?.payload?.sub;

        if (!auth0Id) {
            return res.status(401).json({ error: 'Token inválido o sin subject' });
        }

        // 2. Buscamos si el usuario ya existe
        let user = await UserModel.findOne({ auth0Id });

        // 3. Si existe, lo devolvemos
        if (user) {
            return res.json(user);
        }

        // 4. Si NO existe, lo creamos
        // Los datos (email, name) vienen del BODY de la petición (que envía el frontend)
        const userData = req.body;

        // Validamos con Zod antes de guardar (Safety First)
        // Nota: auth0Id lo forzamos del token, no dejamos que el body lo falsee
        const cleanData = UserSchema.parse({
            ...userData,
            auth0Id: auth0Id,
            roles: ['user']
        });

        user = new UserModel(cleanData);
        await user.save();

        console.log(colors.green(`Nuevo usuario registrado: ${user.email}`));
        res.status(201).json(user);

    } catch (error) {
        console.error(colors.red('Error en syncUser:'), error);
        res.status(500).json({ error: 'Error sincronizando usuario' });
    }
};