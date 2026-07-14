import { TaskItem } from "@/components/tasks/task-item";
import type { Task } from "@/db/schema";

type TaskSectionProps = {
    tasks: Task[];
    title?: string;
    emptyMessage?: string;
    bordered?: boolean;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
};

export function TaskSection({
    tasks,
    title,
    emptyMessage,
    bordered = false,
    onToggle,
    onDelete,
}: TaskSectionProps) {
    return (
        <div className={bordered ? "space-y-2 border-t pt-4" : "space-y-2"}>
            {title && (
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
            )}
            {tasks.length === 0 && emptyMessage && (
                <p className="text-sm text-muted-foreground">{emptyMessage}</p>
            )}
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
            ))}
        </div>
    );
}
