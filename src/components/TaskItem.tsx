"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import clsx from "clsx";
import { motion } from "motion/react";
import { useWeeklyStore } from "@/store/useWeeklyStore";
import type { DayId, Task } from "@/types";
import { fireCelebration } from "@/lib/celebrate";

type Props = {
  dayId: DayId;
  task: Task;
  isToday: boolean;
  containerRef: RefObject<HTMLElement | null>;
};

export function TaskItem({ dayId, task, isToday, containerRef }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const [hover, setHover] = useState(false);
  const checkRef = useRef<HTMLButtonElement>(null);

  const toggleTask = useWeeklyStore((s) => s.toggleTask);
  const editTask = useWeeklyStore((s) => s.editTask);
  const deleteTask = useWeeklyStore((s) => s.deleteTask);

  useEffect(() => {
    setDraft(task.text);
  }, [task.text]);

  function commit() {
    if (!editing) return;
    setEditing(false);
    if (draft.trim() !== task.text) {
      editTask(dayId, task.id, draft);
    }
  }

  function handleToggle() {
    const { justCompleted } = toggleTask(dayId, task.id);
    if (justCompleted) {
      const el = checkRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const x = (rect.left + rect.right) / 2 / window.innerWidth;
        const y = (rect.top + rect.bottom) / 2 / window.innerHeight;
        fireCelebration({ x, y, tone: isToday ? "dark" : "light" });
      }
    }
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -20, scale: 0.95 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={clsx(
        "group/task relative flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors",
        isToday
          ? "hover:bg-shark/[0.07]"
          : "hover:bg-white/[0.03]"
      )}
    >
      {/* Checkbox */}
      <button
        ref={checkRef}
        type="button"
        onClick={handleToggle}
        aria-pressed={task.completed}
        aria-label={task.completed ? "Marcar como pendente" : "Concluir tarefa"}
        className={clsx(
          "focus-ring relative mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200",
          task.completed
            ? "border-shark bg-shark text-white shadow-glow"
            : isToday
              ? "border-shark/40 bg-transparent hover:border-shark hover:bg-shark/10 hover:shadow-glow"
              : "border-white/20 bg-transparent hover:border-shark-soft hover:bg-shark/10"
        )}
      >
        {task.completed && (
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 checkbox-stamp animate-stamp-in"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8.5 6.5 12 13 4.5" />
          </svg>
        )}
      </button>

      {/* Task text */}
      <div className="min-w-0 flex-1">
        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                commit();
              } else if (e.key === "Escape") {
                setDraft(task.text);
                setEditing(false);
              }
            }}
            className={clsx(
              "w-full rounded-md border-b px-0 py-0 text-[15px] leading-snug outline-none transition-colors",
              isToday
                ? "border-shark/40 text-foam caret-cyan"
                : "border-white/20 text-foam caret-shark-soft"
            )}
          />
        ) : (
          <button
            type="button"
            onDoubleClick={() => setEditing(true)}
            onClick={(e) => {
              if (e.detail === 2) return;
            }}
            className={clsx(
              "relative block w-full cursor-text text-left text-[15px] leading-snug transition-all duration-300",
              task.completed
                ? "text-steel-dark opacity-45"
                : "text-foam"
            )}
            title="Clique duplo para editar"
          >
            <span className="relative inline">
              {task.text}
              {task.completed && (
                <span
                  aria-hidden
                  className="absolute left-0 top-1/2 h-[2px] w-full origin-left -translate-y-1/2 animate-strike-in rounded-full bg-shark-soft"
                />
              )}
            </span>
          </button>
        )}
      </div>

      {/* Action buttons */}
      <div
        className={clsx(
          "flex shrink-0 items-center gap-1 transition-all duration-200",
          hover || editing
            ? "translate-x-0 opacity-100"
            : "pointer-events-none translate-x-2 opacity-0"
        )}
      >
        {!editing && (
          <>
            <button
              type="button"
              onClick={() => setEditing(true)}
              aria-label="Editar"
              className="focus-ring flex h-7 w-7 items-center justify-center rounded-md text-[13px] text-steel-dark transition-colors hover:bg-shark/10 hover:text-shark-soft"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11.5 2.5a1.414 1.414 0 1 1 2 2L5 13l-3 1 1-3 8.5-8.5Z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => deleteTask(dayId, task.id)}
              aria-label="Excluir"
              className="focus-ring flex h-7 w-7 items-center justify-center rounded-md text-[13px] text-steel-dark transition-colors hover:bg-magenta/10 hover:text-magenta-soft"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 4h10M6.5 4V2.5h3V4m-5 0 .5 9a1 1 0 0 0 1 .96h4a1 1 0 0 0 1-.96L12 4" />
              </svg>
            </button>
          </>
        )}
      </div>
    </motion.li>
  );
}
