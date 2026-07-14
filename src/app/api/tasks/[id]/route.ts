import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/auth";
import { taskService, TaskNotFoundError } from "@/server/tasks/service";

function parseTaskId(id: string): number | null {
    const taskId = Number(id);
    return Number.isNaN(taskId) ? null : taskId;
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const taskId = parseTaskId(id);

    if (taskId === null) {
        return NextResponse.json({ error: "ID inválido." }, { status: 400 });
    }

    const userId = getCurrentUserId();

    try {
        const tarefaAtualizada = await taskService.toggleStatus(taskId, userId);
        return NextResponse.json(tarefaAtualizada);
    } catch (error) {
        if (error instanceof TaskNotFoundError) {
            return NextResponse.json({ error: error.message }, { status: 404 });
        }
        throw error;
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const taskId = parseTaskId(id);

    if (taskId === null) {
        return NextResponse.json({ error: "ID inválido." }, { status: 400 });
    }

    const userId = getCurrentUserId();

    try {
        await taskService.softDelete(taskId, userId);
        // 204 retorna sucesso, mas sem corpo de resposta
        return new NextResponse(null, { status: 204 });
    } catch (error) {
        if (error instanceof TaskNotFoundError) {
            return NextResponse.json({ error: error.message }, { status: 404 });
        }
        throw error;
    }
}
