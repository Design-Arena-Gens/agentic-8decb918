"use client";

import { DailyPlan, DailyPlanPreferences } from "@/lib/task-types";

interface DailyPlannerProps {
  plan: DailyPlan;
  preferences: DailyPlanPreferences;
  onPreferencesChange: (patch: Partial<DailyPlanPreferences>) => void;
}

export function DailyPlanner({ plan, preferences, onPreferencesChange }: DailyPlannerProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-white to-slate-50 p-6 shadow-sm dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Daily plan</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Balance your focus, support, and buffer time based on energy and availability.
          </p>
        </div>
      </header>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
          Available focus minutes
          <input
            type="number"
            min={30}
            step={15}
            value={preferences.availableMinutes}
            onChange={(event) => onPreferencesChange({ availableMinutes: Number(event.target.value) })}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
          Energy level
          <select
            value={preferences.energyLevel}
            onChange={(event) => onPreferencesChange({ energyLevel: event.target.value as DailyPlanPreferences["energyLevel"] })}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
          Focus blocks
          <input
            type="number"
            min={1}
            max={6}
            value={preferences.focusBlocks}
            onChange={(event) => onPreferencesChange({ focusBlocks: Number(event.target.value) })}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </label>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Focus blocks
          </h3>
          <ul className="mt-3 space-y-3">
            {plan.focus.length === 0 && <li className="text-sm text-slate-500 dark:text-slate-300">No high-impact tasks planned yet.</li>}
            {plan.focus.map((slot) => (
              <li key={slot.id} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <p className="font-semibold text-slate-900 dark:text-slate-100">{slot.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {slot.durationMinutes} min · {slot.rationale}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Support blocks
          </h3>
          <ul className="mt-3 space-y-3">
            {plan.support.length === 0 && <li className="text-sm text-slate-500 dark:text-slate-300">No supporting work queued. Add quick wins or maintenance tasks.</li>}
            {plan.support.map((slot) => (
              <li key={slot.id} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <p className="font-semibold text-slate-900 dark:text-slate-100">{slot.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {slot.durationMinutes} min · {slot.rationale}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="mt-6 flex flex-col gap-3 rounded-xl border border-dashed border-indigo-200 bg-indigo-50/60 p-4 text-sm text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-100">
        <p className="font-semibold">Buffer time: reserve {plan.bufferMinutes} minutes.</p>
        <ul className="list-disc pl-4">
          {plan.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </footer>
    </section>
  );
}
