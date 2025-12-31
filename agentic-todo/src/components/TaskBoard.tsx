"use client";

import { Task, TaskPriority, TaskStatus } from "@/lib/task-types";
import { isDueToday, isOverdue, isUpcoming, sortTasks } from "@/lib/task-utils";
import { TaskCard } from "./TaskCard";

interface PriorityGroups {
  Critical: Task[];
  High: Task[];
  Medium: Task[];
  Low: Task[];
}

interface TaskBoardProps {
  tasks: Task[];
  groups: PriorityGroups;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onPriorityChange: (taskId: string, priority: TaskPriority) => void;
  onCategoryChange: (taskId: string, category: string) => void;
  onDueDateChange: (taskId: string, dueDate?: string) => void;
  onEstimateChange: (taskId: string, minutes?: number) => void;
  onDelete: (taskId: string) => void;
  onAddSubtask: (taskId: string, title: string) => void;
  onSubtaskStatusChange: (taskId: string, subtaskId: string, status: TaskStatus) => void;
}

const PRIORITY_LABELS: Record<keyof PriorityGroups, string> = {
  Critical: "🚨 Critical Priority",
  High: "🔥 High Priority",
  Medium: "⚡ Medium Priority",
  Low: "💤 Low Priority",
};

export function TaskBoard({
  tasks,
  groups,
  onStatusChange,
  onPriorityChange,
  onCategoryChange,
  onDueDateChange,
  onEstimateChange,
  onDelete,
  onAddSubtask,
  onSubtaskStatusChange,
}: TaskBoardProps) {
  const renderColumn = (priority: keyof PriorityGroups) => {
    const columnTasks = groups[priority];
    return (
      <section key={priority} className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {PRIORITY_LABELS[priority]}
        </h3>
        {columnTasks.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-4 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-400">
            Nothing queued here yet. Capture something that matches this priority.
          </p>
        ) : (
          <div className="grid gap-4">
            {columnTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onStatusChange={onStatusChange}
                onPriorityChange={onPriorityChange}
                onCategoryChange={onCategoryChange}
                onDueDateChange={onDueDateChange}
                onEstimateChange={onEstimateChange}
                onDelete={onDelete}
                onAddSubtask={onAddSubtask}
                onSubtaskStatusChange={onSubtaskStatusChange}
              />
            ))}
          </div>
        )}
      </section>
    );
  };

  const todayTasks = sortTasks(tasks.filter((task) => isDueToday(task))); // sorted
  const upcomingTasks = sortTasks(tasks.filter((task) => isUpcoming(task)));
  const overdueTasks = sortTasks(tasks.filter((task) => isOverdue(task)));

  return (
    <section className="space-y-8">
      <header>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">📋 To-Do List</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Tasks are grouped by priority so you can focus on what matters most first.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        {renderColumn("Critical")}
        {renderColumn("High")}
        {renderColumn("Medium")}
        {renderColumn("Low")}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Today</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200">
            {todayTasks.length === 0 && <li>Nothing due today. Maybe schedule a quick win?</li>}
            {todayTasks.map((task) => (
              <li key={task.id} className="flex items-center justify-between">
                <span>{task.title}</span>
                <span className="text-xs text-slate-500">
                  {task.estimatedMinutes ? `${task.estimatedMinutes} min` : "set estimate"}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Upcoming</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200">
            {upcomingTasks.length === 0 && <li>Upcoming looks calm. Capture anything time-sensitive soon.</li>}
            {upcomingTasks.map((task) => (
              <li key={task.id} className="flex items-center justify-between">
                <span>{task.title}</span>
                <span className="text-xs text-slate-500">
                  due {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "tbd"}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-white/90 p-4 shadow-sm dark:border-rose-500/40 dark:bg-rose-500/10">
          <h3 className="text-sm font-semibold text-rose-600 dark:text-rose-200">Overdue</h3>
          <ul className="mt-3 space-y-2 text-sm text-rose-600 dark:text-rose-200">
            {overdueTasks.length === 0 && <li>All caught up. Great job staying ahead!</li>}
            {overdueTasks.map((task) => (
              <li key={task.id} className="flex items-center justify-between">
                <span>{task.title}</span>
                <button
                  className="text-xs font-semibold underline"
                  onClick={() => onStatusChange(task.id, "In Progress")}
                >
                  Start now
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
