import { getCurrentUserId } from "@/lib/auth";
import { taskService } from "@/server/tasks/service";
import { TaskList } from "@/components/tasks/task-list";

// "async" só é possivel porque page.tsx é um Server Component
// pode fazer await direto no banco
export default async function Home() {
  const userId = getCurrentUserId();
  const tarefas = await taskService.listForUser(userId);

  return <TaskList initialTasks={tarefas} />;
}