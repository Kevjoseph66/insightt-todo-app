import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import api from "../api/axios";

export const AuthGuard = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated, isLoading, loginWithRedirect, getAccessTokenSilently, user } = useAuth0();

    useEffect(() => {
        const syncUser = async () => {
            if (isAuthenticated && user) {
                try {
                    const token = await getAccessTokenSilently();
                    // Llamamos al backend para sincronizar (crear usuario en Mongo si no existe)
                    await api.post('/auth/sync', {
                        email: user.email,
                        name: user.name
                    }, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    });
                } catch (error) {
                    console.error("Error sincronizando usuario:", error);
                }
            }
        };

        syncUser();
    }, [isAuthenticated, user, getAccessTokenSilently]);

    if (isLoading) {
        return <div>Cargando autenticación... (Spinner bonito aquí luego)</div>;
    }

    if (!isAuthenticated) {
        // Si no está logueado, mostrar botón o redirigir
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '50px' }}>
                <h1>Bienvenido a Todo App</h1>
                <p>Debes iniciar sesión para gestionar tus tareas.</p>
                <button
                    onClick={() => loginWithRedirect()}
                    style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
                >
                    Iniciar Sesión con Auth0
                </button>
            </div>
        );
    }

    // Si está autenticado, renderiza la App privada
    return <>{children}</>;
};