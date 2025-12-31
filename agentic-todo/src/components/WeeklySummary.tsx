"use client";

import { ProductivitySummary } from "@/lib/task-types";

interface WeeklySummaryProps {
  summary: ProductivitySummary;
}

export function WeeklySummary({ summary }: WeeklySummaryProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
      <header className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Weekly snapshot</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Track momentum and spot bottlenecks before they grow.
        </p>
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Productivity score
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">{summary.productivityScore}</p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Completion rate
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">{summary.completionRate}%</p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Pending vs. done
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
            {summary.completedTasks}/{summary.pendingTasks + summary.completedTasks}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Bottlenecks
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {summary.bottlenecks.length === 0 && <li>No major bottlenecks detected. Keep the tempo!</li>}
            {summary.bottlenecks.map((item) => (
              <li key={item} className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Suggestions
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {summary.suggestions.map((item) => (
              <li key={item} className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
