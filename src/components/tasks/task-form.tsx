"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TASK_CONTENT_MAX_LENGTH } from "@/server/tasks/validation";

type TaskFormProps = {
    onAdd: (content: string) => Promise<void>;
};

export function TaskForm({ onAdd }: TaskFormProps) {
    const [novaTarefa, setNovaTarefa] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        // sem isso o navegador recarregaria a pagina
        // ao submeter o formulário (é padrão HTML)
        e.preventDefault();
        setErro(null);
        if (!novaTarefa.trim()) return;

        setEnviando(true);
        try {
            await onAdd(novaTarefa);
            setNovaTarefa("");
        } catch (error) {
            setErro(error instanceof Error ? error.message : "Erro ao criar tarefa.");
        } finally {
            setEnviando(false);
        }
    }

    return (
        <div className="space-y-2">
            <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                    placeholder="O que precisa ser feito?"
                    value={novaTarefa}
                    onChange={(e) => setNovaTarefa(e.target.value)}
                    maxLength={TASK_CONTENT_MAX_LENGTH}
                />
                <Button type="submit" disabled={enviando}>
                    Adicionar
                </Button>
            </form>
            {erro && <p className="text-sm text-red-600">{erro}</p>}
        </div>
    );
}
