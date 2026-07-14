import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/auth";
import { taskService, TaskValidationError } from "@/server/tasks/service";

export async function GET() {
    const userId = getCurrentUserId();
    const tarefas = await taskService.listForUser(userId);

    return NextResponse.json(tarefas);
}

export async function POST(request: Request) {
    const body = await request.json();
    const userId = getCurrentUserId();

    try {
        const novaTarefa = await taskService.create(body, userId);
        return NextResponse.json(novaTarefa, { status: 201 });
    } catch (error) {
        if (error instanceof TaskValidationError) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }
        throw error;
    }
}
