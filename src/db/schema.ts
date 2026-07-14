import { pgTable, serial, varchar, timestamp, pgEnum } from "drizzle-orm/pg-core";

// tipo postgress, recusa tudo o que não é pendente ou concluido
export const statusEnum = pgEnum("status", ["pendente", "concluido"]);

// pgTable cria uma tabela "tasks"
export const tasks = pgTable("tasks", {
    // serial = número inteiro auto-incrementado, coluna como id unico da linha
    id: serial("id").primaryKey(),

    // limite de 280 caracteres, não pode ficar nulo
    content: varchar("content", { length: 280 }).notNull(),

    //se não especificar a tarefa, já nasce como pendente
    status: statusEnum("status").notNull().default("pendente"),

    //
    userId: varchar("user_id", {length: 255 }).notNull(),

    //data e hora preenche na criação da linha
    createdAt: timestamp("created_at").notNull().defaultNow(),

    //o valor padrão é nulo, quer saber quando foi excluida somente
    deletedAt: timestamp("deleted_at"),

});

export type Task = typeof tasks.$inferSelect;