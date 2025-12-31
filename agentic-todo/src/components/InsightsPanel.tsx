"use client";

import { useState } from "react";
import { InsightPrompt } from "@/lib/task-types";

interface InsightsPanelProps {
  insight: InsightPrompt;
}

export function InsightsPanel({ insight }: InsightsPanelProps) {
  const [reflection, setReflection] = useState<string>("");

  return (
    <section className="rounded-2xl border border-indigo-200 bg-indigo-50/80 p-6 shadow-sm dark:border-indigo-500/40 dark:bg-indigo-500/10">
      <header className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-indigo-900 dark:text-indigo-100">Next best move</h2>
      </header>
      <div className="mt-3 space-y-3 text-sm text-indigo-900 dark:text-indigo-100">
        <p className="font-semibold">Question: {insight.question}</p>
        <p className="rounded-xl bg-white/80 px-4 py-3 text-sm font-medium text-indigo-800 shadow-sm dark:bg-slate-900/70 dark:text-indigo-100">
          Tip: {insight.tip}
        </p>
      </div>
      <div className="mt-4 flex flex-col gap-2 text-sm text-indigo-900 dark:text-indigo-100">
        <label htmlFor="reflection" className="text-xs uppercase tracking-wide">
          Jot down a quick response
        </label>
        <textarea
          id="reflection"
          value={reflection}
          onChange={(event) => setReflection(event.target.value)}
          placeholder="Capture your next step or insight"
          className="min-h-[80px] rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:border-indigo-500/30 dark:bg-slate-900 dark:text-indigo-100"
        />
      </div>
    </section>
  );
}
