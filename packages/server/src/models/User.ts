import mongoose, { Schema, Document } from 'mongoose';
import { User } from '@app/shared'; // ¡Importamos el tipo compartido!

// Extendemos Document de Mongoose con nuestro tipo User
// Esto nos da autocompletado: user.email, user.auth0Id, etc.
export interface IUserDocument extends Omit<User, 'id'>, Document { }

const UserSchemaMongoose = new Schema<IUserDocument>({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true, // Indexado para evitar duplicados
        lowercase: true,
        trim: true
    },
    auth0Id: {
        type: String,
        required: true,
        unique: true // Vital: Un usuario de Auth0 = Un usuario en nuestra DB
    },
    roles: {
        type: [String],
        default: ['user']
    }
}, {
    timestamps: true // Crea createdAt y updatedAt automático
});

const UserModel = mongoose.model<IUserDocument>('User', UserSchemaMongoose);

export default UserModel;