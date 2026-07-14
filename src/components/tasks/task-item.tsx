import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import type { Task } from "@/db/schema";

type TaskItemProps = {
    task: Task;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
};

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
    const concluida = task.status === "concluido";

    return (
        <div className="flex items-center gap-3">
            <Checkbox checked={concluida} onCheckedChange={() => onToggle(task.id)} />
            <span className={concluida ? "flex-1 text-muted-foreground line-through" : "flex-1"}>
                {task.content}
            </span>
            <Button variant="ghost" size="sm" onClick={() => onDelete(task.id)}>
                Excluir
            </Button>
        </div>
    );
}
