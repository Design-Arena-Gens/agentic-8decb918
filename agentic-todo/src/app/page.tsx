"use client";

import { TaskBoard } from "@/components/TaskBoard";
import { TaskInput } from "@/components/TaskInput";
import { DailyPlanner } from "@/components/DailyPlanner";
import { RemindersPanel } from "@/components/RemindersPanel";
import { WeeklySummary } from "@/components/WeeklySummary";
import { InsightsPanel } from "@/components/InsightsPanel";
import { useTaskController } from "@/hooks/useTaskController";

export default function Home() {
  const {
    tasks,
    prioritizedGroups,
    addTaskFromInput,
    setTaskStatus,
    setTaskPriority,
    setTaskCategory,
    setTaskDueDate,
    setTaskEstimate,
    deleteTask,
    addSubtask,
    setSubtaskStatus,
    dailyPlan,
    preferences,
    setPreferences,
    summary,
    insight,
  } = useTaskController();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 pb-16 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-10 sm:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
              Intelligent Task Navigator
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Capture tasks naturally, organize with smart prioritization, and stay ahead with daily plans, reminders, and weekly insights.
            </p>
          </div>
        </div>

        <TaskInput onCapture={addTaskFromInput} />

        <div className="grid gap-8 xl:grid-cols-[2fr_1fr]">
          <TaskBoard
            tasks={tasks}
            groups={prioritizedGroups}
            onStatusChange={setTaskStatus}
            onPriorityChange={setTaskPriority}
            onCategoryChange={setTaskCategory}
            onDueDateChange={setTaskDueDate}
            onEstimateChange={setTaskEstimate}
            onDelete={deleteTask}
            onAddSubtask={addSubtask}
            onSubtaskStatusChange={setSubtaskStatus}
          />
          <div className="flex flex-col gap-6">
            <RemindersPanel tasks={tasks} />
            <InsightsPanel insight={insight} />
          </div>
        </div>

        <DailyPlanner
          plan={dailyPlan}
          preferences={preferences}
          onPreferencesChange={setPreferences}
        />

        <WeeklySummary summary={summary} />
      </main>
    </div>
  );
}
