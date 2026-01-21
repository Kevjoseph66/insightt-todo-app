import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth0 } from '@auth0/auth0-react';
import api from '../api/axios';
import type { Task, CreateTaskDTO, UpdateTaskDTO } from '@app/shared/src/task';

export const useTasks = () => {
    const { getAccessTokenSilently } = useAuth0();
    const queryClient = useQueryClient();

    // Helper para Headers
    const getHeaders = async () => {
        const token = await getAccessTokenSilently();
        return { Authorization: `Bearer ${token}` };
    };

    // 1. LEER (GET)
    const tasksQuery = useQuery({
        queryKey: ['tasks'],
        queryFn: async () => {
            const headers = await getHeaders();
            const { data } = await api.get<Task[]>('/tasks', { headers });
            return data;
        }
    });

    // 2. CREAR (POST)
    const createTaskMutation = useMutation({
        mutationFn: async (newTask: CreateTaskDTO) => {
            const headers = await getHeaders();
            const { data } = await api.post<Task>('/tasks', newTask, { headers });
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        }
    });

    // 3. ACTUALIZAR (PUT)
    const updateTaskMutation = useMutation({
        mutationFn: async ({ id, data }: { id: string; data: UpdateTaskDTO }) => {
            const headers = await getHeaders();
            const response = await api.put<Task>(`/tasks/${id}`, data, { headers });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        }
    });

    // 4. ELIMINAR (DELETE)
    const deleteTaskMutation = useMutation({
        mutationFn: async (id: string) => {
            const headers = await getHeaders();
            await api.delete(`/tasks/${id}`, { headers });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        }
    });

    // 5. MARK AS DONE (PATCH) - ¡CORREGIDO!
    const markDoneMutation = useMutation({
        mutationFn: async (id: string) => {
            const headers = await getHeaders();
            // Enviamos body vacío {} porque es un PATCH de acción
            const response = await api.patch<Task>(`/tasks/${id}/done`, {}, { headers });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        }
    });

    return {
        tasks: tasksQuery.data || [],
        isLoading: tasksQuery.isLoading,
        isError: tasksQuery.isError,
        error: tasksQuery.error,
        createTask: createTaskMutation.mutateAsync,
        updateTask: updateTaskMutation.mutateAsync,
        deleteTask: deleteTaskMutation.mutateAsync,
        markTaskAsDone: markDoneMutation.mutateAsync // Ahora sí existe .mutateAsync
    };
};