import { and, desc, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import { tasks, type Task } from "@/db/schema";

export const taskRepository = {
    async listActiveForUser(userId: string): Promise<Task[]> {
        return db
            .select()
            .from(tasks)
            .where(and(eq(tasks.userId, userId), isNull(tasks.deletedAt)))
            .orderBy(desc(tasks.createdAt));
    },

    async findActiveByIdForUser(id: number, userId: string): Promise<Task | undefined> {
        const [task] = await db
            .select()
            .from(tasks)
            .where(and(eq(tasks.id, id), eq(tasks.userId, userId), isNull(tasks.deletedAt)));

        return task;
    },

    async create(content: string, userId: string): Promise<Task> {
        const [task] = await db
            .insert(tasks)
            .values({ content, userId })
            .returning();

        return task;
    },

    async updateStatus(id: number, status: Task["status"]): Promise<Task> {
        const [task] = await db
            .update(tasks)
            .set({ status })
            .where(eq(tasks.id, id))
            .returning();

        return task;
    },

    async softDelete(id: number): Promise<void> {
        await db.update(tasks).set({ deletedAt: new Date() }).where(eq(tasks.id, id));
    },
};
