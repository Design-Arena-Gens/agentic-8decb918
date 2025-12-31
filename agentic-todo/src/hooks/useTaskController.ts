import { useCallback, useMemo, useState } from "react";
import { nanoid } from "nanoid";
import { parseTask, updateTaskMetadata } from "@/lib/task-parser";
import {
  DailyPlan,
  DailyPlanPreferences,
  InsightPrompt,
  ProductivitySummary,
  Task,
  TaskPriority,
  TaskStatus,
} from "@/lib/task-types";
import {
  buildDailyPlan,
  groupTasksByPriority,
  nextInsight,
  summarizeProductivity,
  upcomingReminders,
} from "@/lib/task-utils";
import { usePersistentState } from "./usePersistentState";

const DEFAULT_PREFERENCES: DailyPlanPreferences = {
  availableMinutes: 360,
  energyLevel: "Medium",
  focusBlocks: 3,
};

export function useTaskController() {
  const [tasks, setTasks] = usePersistentState<Task[]>("tasks", []);
  const [preferences, setPreferences] = usePersistentState<DailyPlanPreferences>(
    "dailyPreferences",
    DEFAULT_PREFERENCES,
  );
  const [lastInsight, setLastInsight] = useState<InsightPrompt>(() => nextInsight([]));

  const addTaskFromInput = useCallback(
    (input: string) => {
      const { task } = parseTask(input);
      setTasks((prev) => {
        const next = [...prev, task].map((item) => updateTaskMetadata(item));
        setLastInsight(nextInsight(next));
        return next;
      });
      return task;
    },
    [setTasks],
  );

  const updateTask = useCallback(
    (taskId: string, patch: Partial<Task>) => {
      setTasks((prev) => {
        const next = prev.map((task) =>
          task.id === taskId ? updateTaskMetadata({ ...task, ...patch }) : task,
        );
        setLastInsight(nextInsight(next));
        return next;
      });
    },
    [setTasks],
  );

  const setTaskStatus = useCallback(
    (taskId: string, status: TaskStatus) => {
      setTasks((prev) => {
        const next = prev.map((task) =>
          task.id === taskId
            ? updateTaskMetadata({ ...task, status, updatedAt: new Date().toISOString() })
            : task,
        );
        setLastInsight(nextInsight(next));
        return next;
      });
    },
    [setTasks],
  );

  const setTaskPriority = useCallback(
    (taskId: string, priority: TaskPriority) => updateTask(taskId, { priority }),
    [updateTask],
  );

  const setTaskCategory = useCallback(
    (taskId: string, category: string) => updateTask(taskId, { category }),
    [updateTask],
  );

  const setTaskDueDate = useCallback(
    (taskId: string, dueDate?: string) => updateTask(taskId, { dueDate }),
    [updateTask],
  );

  const setTaskEstimate = useCallback(
    (taskId: string, estimatedMinutes?: number) => updateTask(taskId, { estimatedMinutes }),
    [updateTask],
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      setTasks((prev) => {
        const next = prev.filter((task) => task.id !== taskId);
        setLastInsight(nextInsight(next));
        return next;
      });
    },
    [setTasks],
  );

  const addSubtask = useCallback(
    (taskId: string, title: string) => {
      if (!title.trim()) return;
      setTasks((prev) => {
        const next = prev.map((task) => {
          if (task.id !== taskId) return task;
          const updatedTask: Task = {
            ...task,
            subtasks: [
              ...task.subtasks,
              {
                id: nanoid(),
                title: title.trim(),
                status: "Pending",
              },
            ],
          };
          return updateTaskMetadata(updatedTask);
        });
        setLastInsight(nextInsight(next));
        return next;
      });
    },
    [setTasks],
  );

  const setSubtaskStatus = useCallback(
    (taskId: string, subtaskId: string, status: TaskStatus) => {
      setTasks((prev) => {
        const next = prev.map((task) => {
          if (task.id !== taskId) return task;
          const updatedTask: Task = {
            ...task,
            subtasks: task.subtasks.map((subtask) =>
              subtask.id === subtaskId ? { ...subtask, status } : subtask,
            ),
          };
          return updateTaskMetadata(updatedTask);
        });
        setLastInsight(nextInsight(next));
        return next;
      });
    },
    [setTasks],
  );

  const prioritizedGroups = useMemo(() => groupTasksByPriority(tasks), [tasks]);
  const reminders = useMemo(() => upcomingReminders(tasks), [tasks]);
  const summary: ProductivitySummary = useMemo(
    () => summarizeProductivity(tasks),
    [tasks],
  );
  const dailyPlan: DailyPlan = useMemo(
    () => buildDailyPlan(tasks, preferences),
    [tasks, preferences],
  );

  const setPreferencesSafely = useCallback(
    (patch: Partial<DailyPlanPreferences>) => {
      setPreferences((prev) => ({ ...prev, ...patch }));
      setLastInsight(nextInsight(tasks));
    },
    [setPreferences, tasks],
  );

  return {
    tasks,
    addTaskFromInput,
    updateTask,
    setTaskStatus,
    setTaskPriority,
    setTaskCategory,
    setTaskDueDate,
    setTaskEstimate,
    deleteTask,
    addSubtask,
    setSubtaskStatus,
    preferences,
    setPreferences: setPreferencesSafely,
    prioritizedGroups,
    summary,
    dailyPlan,
    reminders,
    insight: lastInsight,
  };
}
