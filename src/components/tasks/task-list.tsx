"use client";
// isso avisa ao Next.js que o componente precisa rodar no navegador

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TaskForm } from "@/components/tasks/task-form";
import { TaskSection } from "@/components/tasks/task-section";
import type { Task } from "@/db/schema";

export function TaskList({ initialTasks }: { initialTasks: Task[] }) {
    // useState cria uma variavel toda vez que chamamos setTasks
    const [tasks, setTasks] = useState(initialTasks);

    // não guardamos duas linhas separadas, filtramos a partir de uma
    // única fonte (tasks)
    const pendentes = tasks.filter((t) => t.status === "pendente");
    const concluidas = tasks.filter((t) => t.status === "concluido");

    async function adicionarTarefa(content: string) {
        const res = await fetch("/api/tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content }),
        });

        if (!res.ok) {
            const data = await res.json();
            throw new Error(data.error ?? "Erro ao criar tarefa.");
        }

        const tarefaCriada = await res.json();
        // adiciona nova tarefa no inicio da lista, sem recarregar página
        setTasks((atual) => [tarefaCriada, ...atual]);
    }

    async function alternarStatus(id: number) {
        const res = await fetch(`/api/tasks/${id}`, { method: "PATCH" });
        if (!res.ok) return;
        const tarefaAtualizada = await res.json();
        // substitui somente a que mudou, outras intactas
        setTasks((atual) => atual.map((t) => (t.id === id ? tarefaAtualizada : t)));
    }

    async function excluirTarefa(id: number) {
        const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
        if (!res.ok) return;
        // Remove a tarefa da lista local, o soft delete já aconteceu
        setTasks((atual) => atual.filter((t) => t.id !== id));
    }

    return (
        <div className="mx-auto max-w-xl space-y-6 p-6">
            <Card>
                <CardHeader>
                    <CardTitle>Minhas tarefas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <TaskForm onAdd={adicionarTarefa} />

                    <TaskSection
                        tasks={pendentes}
                        emptyMessage="Nenhuma tarefa pendente."
                        onToggle={alternarStatus}
                        onDelete={excluirTarefa}
                    />

                    {concluidas.length > 0 && (
                        <TaskSection
                            tasks={concluidas}
                            title="Concluídas"
                            bordered
                            onToggle={alternarStatus}
                            onDelete={excluirTarefa}
                        />
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
