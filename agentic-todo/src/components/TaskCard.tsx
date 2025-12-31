"use client";

import { format, formatDistanceToNow, isPast, isToday } from "date-fns";
import { ChangeEvent, useMemo, useState } from "react";
import clsx from "clsx";
import { Task, TaskPriority, TaskStatus } from "@/lib/task-types";

interface TaskCardProps {
  task: Task;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onPriorityChange: (taskId: string, priority: TaskPriority) => void;
  onCategoryChange: (taskId: string, category: string) => void;
  onDueDateChange: (taskId: string, dueDate?: string) => void;
  onEstimateChange: (taskId: string, minutes?: number) => void;
  onDelete: (taskId: string) => void;
  onAddSubtask: (taskId: string, title: string) => void;
  onSubtaskStatusChange: (taskId: string, subtaskId: string, status: TaskStatus) => void;
}

const PRIORITY_OPTIONS: TaskPriority[] = ["Critical", "High", "Medium", "Low"];
const STATUS_OPTIONS: TaskStatus[] = ["Pending", "In Progress", "Completed"];

function asDateTimeLocal(iso?: string) {
  if (!iso) return "";
  const date = new Date(iso);
  const offset = date.getTimezoneOffset();
  const adjusted = new Date(date.getTime() - offset * 60 * 1000);
  return adjusted.toISOString().slice(0, 16);
}

function makeDueLabel(task: Task) {
  if (!task.dueDate) return "No date";
  const due = new Date(task.dueDate);
  const descriptor = isPast(due)
    ? `Overdue by ${formatDistanceToNow(due, { addSuffix: true }).replace("about ", "")}`
    : isToday(due)
      ? `Today · ${format(due, "p")}`
      : formatDistanceToNow(due, { addSuffix: true });
  return `${format(due, "EEE d MMM, p")} · ${descriptor}`;
}

export function TaskCard({
  task,
  onStatusChange,
  onPriorityChange,
  onCategoryChange,
  onDueDateChange,
  onEstimateChange,
  onDelete,
  onAddSubtask,
  onSubtaskStatusChange,
}: TaskCardProps) {
  const [subtaskInput, setSubtaskInput] = useState("");
  const statusAccent = useMemo(() => {
    switch (task.status) {
      case "Completed":
        return "bg-emerald-500/90 text-white";
      case "In Progress":
        return "bg-amber-500/90 text-white";
      default:
        return "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200";
    }
  }, [task.status]);

  const clarificationBadges = useMemo(() => {
    if (!task.needsClarification.length) return null;
    return (
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {task.needsClarification.map((item) => (
          <span
            key={item}
            className="rounded-full bg-rose-50 px-2 py-1 font-medium text-rose-600 shadow-sm ring-1 ring-rose-100 dark:bg-rose-500/10 dark:text-rose-200 dark:ring-rose-500/30"
          >
            Need {item}
          </span>
        ))}
      </div>
    );
  }, [task.needsClarification]);

  const handleDueDateChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (!value) {
      onDueDateChange(task.id, undefined);
      return;
    }
    const zoned = new Date(value);
    onDueDateChange(task.id, zoned.toISOString());
  };

  const handleEstimateChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (!value) {
      onEstimateChange(task.id, undefined);
      return;
    }
    const minutes = Number(value);
    onEstimateChange(task.id, Number.isFinite(minutes) ? minutes : undefined);
  };

  const overdue = task.dueDate ? isPast(new Date(task.dueDate)) && task.status !== "Completed" : false;

  return (
    <article className={clsx(
      "group rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80",
      overdue && "border-rose-300 shadow-rose-100 hover:border-rose-400 dark:border-rose-500/60",
    )}>
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {task.title}
          </h3>
          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {task.category} · {task.eisenhower}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={clsx("rounded-full px-3 py-1 text-xs font-semibold", statusAccent)}>
            {task.status}
          </span>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="rounded-full border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-500 transition hover:bg-rose-50 dark:border-rose-500/40 dark:text-rose-300 dark:hover:bg-rose-500/10"
          >
            Remove
          </button>
        </div>
      </header>

      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Deadline
          </dt>
          <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">{makeDueLabel(task)}</dd>
          <input
            type="datetime-local"
            value={asDateTimeLocal(task.dueDate)}
            onChange={handleDueDateChange}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Priority & Effort
          </dt>
          <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-center">
            <select
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              value={task.priority}
              onChange={(event) => onPriorityChange(task.id, event.target.value as TaskPriority)}
            >
              {PRIORITY_OPTIONS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <input
              type="number"
              min={5}
              step={5}
              placeholder="Est. minutes"
              value={task.estimatedMinutes ?? ""}
              onChange={handleEstimateChange}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Status
          </dt>
          <select
            value={task.status}
            onChange={(event) => onStatusChange(task.id, event.target.value as TaskStatus)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Category
          </dt>
          <input
            type="text"
            value={task.category}
            onChange={(event) => onCategoryChange(task.id, event.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </dl>

      {task.subtasks.length > 0 && (
        <div className="mt-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Suggested subtasks
          </p>
          <ul className="space-y-2">
            {task.subtasks.map((subtask) => (
              <li
                key={subtask.id}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={subtask.status === "Completed"}
                    onChange={(event) =>
                      onSubtaskStatusChange(
                        task.id,
                        subtask.id,
                        event.target.checked ? "Completed" : "Pending",
                      )
                    }
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-400"
                  />
                  <span
                    className={clsx(
                      "text-slate-700 dark:text-slate-200",
                      subtask.status === "Completed" && "line-through opacity-70",
                    )}
                  >
                    {subtask.title}
                  </span>
                </label>
                {subtask.status !== "Completed" && (
                  <button
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 transition hover:bg-indigo-100 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-200"
                    onClick={() => onSubtaskStatusChange(task.id, subtask.id, "In Progress")}
                  >
                    In progress
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          type="text"
          value={subtaskInput}
          placeholder="Add a quick subtask"
          onChange={(event) => setSubtaskInput(event.target.value)}
          className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <button
          type="button"
          onClick={() => {
            if (!subtaskInput.trim()) return;
            onAddSubtask(task.id, subtaskInput);
            setSubtaskInput("");
          }}
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-indigo-600"
        >
          Add subtask
        </button>
      </div>

      {clarificationBadges}
    </article>
  );
}
