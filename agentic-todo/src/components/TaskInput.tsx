"use client";

import { FormEvent, useMemo, useState } from "react";
import { Task } from "@/lib/task-types";

interface TaskInputProps {
  onCapture: (input: string) => Task;
}

const EXAMPLES = [
  "Tomorrow 8am finalize marketing deck (90 mins) high priority work",
  "Friday submit AI paper draft, 2h study",
  "Book annual physical next week, personal health",
];

export function TaskInput({ onCapture }: TaskInputProps) {
  const [value, setValue] = useState("");
  const [lastCaptured, setLastCaptured] = useState<Task | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [placeholder] = useState(
    () => EXAMPLES[Math.floor(Math.random() * EXAMPLES.length)],
  );

  const followUpQuestion = useMemo(() => {
    if (!lastCaptured) return null;
    if (lastCaptured.needsClarification.includes("Due date")) {
      return `When should "${lastCaptured.title}" be done?`;
    }
    if (lastCaptured.needsClarification.includes("Estimated effort")) {
      return `Roughly how long will "${lastCaptured.title}" take?`;
    }
    if (lastCaptured.needsClarification.includes("Category")) {
      return `Should we track "${lastCaptured.title}" under Work, Personal, Study, Health, or something custom?`;
    }
    return null;
  }, [lastCaptured]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!value.trim()) {
      setError("Let us capture a task first.");
      return;
    }
    try {
      const task = onCapture(value.trim());
      setLastCaptured(task);
      setValue("");
      setError(null);
    } catch (captureError) {
      console.error(captureError);
      setError("Unable to capture that task. Try rephrasing or add a few more details.");
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/60">
      <header className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Capture tasks in plain language
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          I will parse the intent, deadline, priority, and context automatically.
        </p>
      </header>
      <form className="mt-4 flex flex-col gap-3" onSubmit={handleSubmit}>
        <textarea
          className="min-h-[96px] w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          placeholder={placeholder}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tip: Mention timing such as tomorrow 4pm, effort like 45 minutes, or note the priority level.
          </p>
          <button
            type="submit"
            className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            Add task
          </button>
        </div>
        {error && <p className="text-sm text-rose-500">{error}</p>}
      </form>
      {lastCaptured && (
        <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          <p className="font-medium text-slate-900 dark:text-slate-100">
            Captured: <span className="font-semibold">{lastCaptured.title}</span>
          </p>
          <div className="mt-2 grid gap-1 text-xs sm:grid-cols-2">
            <span>
              Priority: <strong>{lastCaptured.priority}</strong>
            </span>
            <span>
              Category: <strong>{lastCaptured.category}</strong>
            </span>
            <span>
              Due: <strong>{lastCaptured.dueDate ? new Date(lastCaptured.dueDate).toLocaleString() : "None yet"}</strong>
            </span>
            <span>
              Est. effort: <strong>{lastCaptured.estimatedMinutes ? `${lastCaptured.estimatedMinutes} min` : "Add estimate"}</strong>
            </span>
          </div>
          {followUpQuestion && (
            <p className="mt-3 rounded-lg bg-white px-3 py-2 text-xs font-medium text-indigo-700 shadow-inner dark:bg-slate-800 dark:text-indigo-200">
              {followUpQuestion}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
