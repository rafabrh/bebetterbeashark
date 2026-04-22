"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Day, DayId, Task, WeekState } from "@/types";
import { DAY_ORDER } from "@/lib/days";
import type { ImportedTaskEntry } from "@/lib/taskImport";

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

function normalizeTaskText(text: string): string {
  return text.trim().replace(/\s+/g, " ").toLowerCase();
}

function emptyWeek(): Record<DayId, Day> {
  return DAY_ORDER.reduce(
    (acc, id) => {
      acc[id] = { id, tasks: [] };
      return acc;
    },
    {} as Record<DayId, Day>
  );
}

type WeeklyStore = WeekState & {
  addTask: (day: DayId, text: string) => void;
  importTasks: (entries: ImportedTaskEntry[]) => void;
  syncTemplateTasks: (entries: ImportedTaskEntry[]) => void;
  toggleTask: (day: DayId, taskId: string) => { justCompleted: boolean };
  editTask: (day: DayId, taskId: string, text: string) => void;
  deleteTask: (day: DayId, taskId: string) => void;
  clearCompleted: (day: DayId) => void;
  resetAll: () => void;
  _hasHydrated: boolean;
  _setHydrated: (v: boolean) => void;
};

export const useWeeklyStore = create<WeeklyStore>()(
  persist(
    (set, get) => ({
      days: emptyWeek(),
      _hasHydrated: false,
      _setHydrated: (v) => set({ _hasHydrated: v }),

      addTask: (day, text) => {
        const clean = text.trim();
        if (!clean) return;
        const task: Task = {
          id: uid(),
          text: clean,
          completed: false,
          createdAt: Date.now(),
        };

        set((state) => ({
          days: {
            ...state.days,
            [day]: {
              ...state.days[day],
              tasks: [...state.days[day].tasks, task],
            },
          },
        }));
      },

      importTasks: (entries) => {
        if (entries.length === 0) return;

        set((state) => {
          const days = DAY_ORDER.reduce(
            (acc, day) => {
              acc[day] = {
                ...state.days[day],
                tasks: [...state.days[day].tasks],
              };
              return acc;
            },
            {} as Record<DayId, Day>
          );

          for (const entry of entries) {
            const clean = entry.text.trim();
            if (!clean) continue;

            days[entry.day].tasks.push({
              id: uid(),
              text: clean,
              completed: false,
              createdAt: Date.now(),
            });
          }

          return { days };
        });
      },

      syncTemplateTasks: (entries) => {
        if (entries.length === 0) return;

        set((state) => {
          let changed = false;
          const days = DAY_ORDER.reduce(
            (acc, day) => {
              acc[day] = {
                ...state.days[day],
                tasks: [...state.days[day].tasks],
              };
              return acc;
            },
            {} as Record<DayId, Day>
          );

          for (const entry of entries) {
            const clean = entry.text.trim();
            if (!clean) continue;

            const key = normalizeTaskText(clean);
            const exists = days[entry.day].tasks.some(
              (task) => normalizeTaskText(task.text) === key
            );

            if (exists) continue;

            days[entry.day].tasks.push({
              id: uid(),
              text: clean,
              completed: false,
              createdAt: Date.now(),
            });
            changed = true;
          }

          return changed ? { days } : state;
        });
      },

      toggleTask: (day, taskId) => {
        let justCompleted = false;

        set((state) => {
          const tasks = state.days[day].tasks.map((task) => {
            if (task.id !== taskId) return task;

            const nextCompleted = !task.completed;
            if (nextCompleted) justCompleted = true;

            return {
              ...task,
              completed: nextCompleted,
              completedAt: nextCompleted ? Date.now() : undefined,
            };
          });

          return {
            days: {
              ...state.days,
              [day]: { ...state.days[day], tasks },
            },
          };
        });

        return { justCompleted };
      },

      editTask: (day, taskId, text) => {
        const clean = text.trim();
        if (!clean) {
          get().deleteTask(day, taskId);
          return;
        }

        set((state) => ({
          days: {
            ...state.days,
            [day]: {
              ...state.days[day],
              tasks: state.days[day].tasks.map((task) =>
                task.id === taskId ? { ...task, text: clean } : task
              ),
            },
          },
        }));
      },

      deleteTask: (day, taskId) => {
        set((state) => ({
          days: {
            ...state.days,
            [day]: {
              ...state.days[day],
              tasks: state.days[day].tasks.filter((task) => task.id !== taskId),
            },
          },
        }));
      },

      clearCompleted: (day) => {
        set((state) => ({
          days: {
            ...state.days,
            [day]: {
              ...state.days[day],
              tasks: state.days[day].tasks.filter((task) => !task.completed),
            },
          },
        }));
      },

      resetAll: () => set({ days: emptyWeek() }),
    }),
    {
      name: "weeklyflow:v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ days: state.days }),
      onRehydrateStorage: () => (state) => {
        state?._setHydrated(true);
      },
    }
  )
);

export const selectDay = (id: DayId) => (state: WeeklyStore) => state.days[id];
