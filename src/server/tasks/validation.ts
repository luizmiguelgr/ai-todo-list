import { z } from "zod";

// única fonte de verdade para o limite de caracteres,
// precisa bater com o varchar("content", { length: 280 }) do schema
export const TASK_CONTENT_MAX_LENGTH = 280;

export const createTaskSchema = z.object({
    content: z
        .string({ error: "O campo 'content' é obrigatório e deve ser texto." })
        .trim()
        .min(1, "A tarefa não pode estar vazia.")
        .max(
            TASK_CONTENT_MAX_LENGTH,
            `A tarefa não pode ter mais de ${TASK_CONTENT_MAX_LENGTH} caracteres.`
        ),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
