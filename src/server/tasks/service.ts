import { taskRepository } from "./repository";
import { createTaskSchema } from "./validation";
import type { Task } from "@/db/schema";

export class TaskValidationError extends Error {}
export class TaskNotFoundError extends Error {}

export const taskService = {
    async listForUser(userId: string): Promise<Task[]> {
        return taskRepository.listActiveForUser(userId);
    },

    async create(input: unknown, userId: string): Promise<Task> {
        const parsed = createTaskSchema.safeParse(input);

        if (!parsed.success) {
            throw new TaskValidationError(parsed.error.issues[0].message);
        }

        return taskRepository.create(parsed.data.content, userId);
    },

    async toggleStatus(taskId: number, userId: string): Promise<Task> {
        const tarefaAtual = await taskRepository.findActiveByIdForUser(taskId, userId);

        if (!tarefaAtual) {
            throw new TaskNotFoundError("Tarefa não encontrada.");
        }

        const novoStatus = tarefaAtual.status === "pendente" ? "concluido" : "pendente";

        return taskRepository.updateStatus(taskId, novoStatus);
    },

    async softDelete(taskId: number, userId: string): Promise<void> {
        const tarefaAtual = await taskRepository.findActiveByIdForUser(taskId, userId);

        if (!tarefaAtual) {
            throw new TaskNotFoundError("Tarefa não encontrada.");
        }

        await taskRepository.softDelete(taskId);
    },
};
