"use client";

import { formatDistanceToNow } from "date-fns";
import { Task } from "@/lib/task-types";
import { upcomingReminders } from "@/lib/task-utils";

interface RemindersPanelProps {
  tasks: Task[];
}

export function RemindersPanel({ tasks }: RemindersPanelProps) {
  const reminders = upcomingReminders(tasks);
  return (
    <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 shadow-sm dark:border-amber-400/40 dark:bg-amber-500/10">
      <header className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-amber-800 dark:text-amber-200">Reminders</h2>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-500/30 dark:text-amber-100">
          {reminders.length} due soon
        </span>
      </header>
      <ul className="mt-4 space-y-3 text-sm">
        {reminders.length === 0 && (
          <li className="text-amber-700/80 dark:text-amber-100/80">
            You are on track. I will surface anything urgent here.
          </li>
        )}
        {reminders.map((task) => (
          <li
            key={task.id}
            className="flex flex-col gap-1 rounded-xl border border-amber-200 bg-white/70 px-4 py-3 text-amber-900 shadow-sm dark:border-amber-500/30 dark:bg-slate-900/80 dark:text-amber-50"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold">{task.title}</span>
              <span className="text-xs uppercase tracking-wide">{task.priority}</span>
            </div>
            <p className="text-xs">
              Due {task.dueDate ? formatDistanceToNow(new Date(task.dueDate), { addSuffix: true }) : "soon"}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
