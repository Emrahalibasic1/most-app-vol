import { useState } from "react";
import KanbanBoard from "../components/tasks/KanbanBoard";
import TaskDetailPanel from "../components/tasks/TaskDetailPanel";
import CompletionModal from "../components/tasks/CompletionModal";
import { INITIAL_TASKS, MEMBERS } from "../data/mockTasks";
import { TEAM_MEMBERS, TEAMS_DATA } from "../data/mockTeams";
import type { Task, TaskCompletion, TaskStatus } from "../types/task";

function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [openId, setOpenId] = useState<string | null>(null);
  const [completingId, setCompletingId] = useState<string | null>(null);

  const openTask = tasks.find((t) => t.id === openId);
  const completingTask = tasks.find((t) => t.id === completingId);

  function handleStatusChange(id: string, status: TaskStatus) {
    if (status === "done") {
      // završetak zahtijeva obavezan osvrt
      setCompletingId(id);
      return;
    }
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status, completion: undefined } : t)),
    );
  }

  function handleComplete(completion: TaskCompletion) {
    if (!completingId) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === completingId ? { ...t, status: "done", completion } : t)),
    );
    setCompletingId(null);
  }

  const coordinatorName = completingTask
    ? TEAM_MEMBERS.find((m) => m.id === TEAMS_DATA.find((tm) => tm.id === completingTask.team)?.coordinatorId)?.name
    : undefined;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Zadaci i projekti</h1>
      <p className="mt-1 mb-6 text-sm text-slate-500 dark:text-slate-400">
        Pregled, prioriteti i koordinacija zadataka kroz timove i faze rada.
      </p>
      <KanbanBoard tasks={tasks} members={MEMBERS} onOpenTask={setOpenId} />

      {openTask && (
        <TaskDetailPanel
          task={openTask}
          assignee={MEMBERS.find((m) => m.id === openTask.assigneeId)}
          onClose={() => setOpenId(null)}
          onStatusChange={handleStatusChange}
          closeOnEscape={!completingTask}
        />
      )}

      {completingTask && (
        <CompletionModal
          task={completingTask}
          coordinatorName={coordinatorName}
          onCancel={() => setCompletingId(null)}
          onConfirm={handleComplete}
        />
      )}
    </div>
  );
}

export default Tasks;