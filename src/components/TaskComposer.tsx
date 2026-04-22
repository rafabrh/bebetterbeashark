"use client";

import { useState } from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "motion/react";
import { useWeeklyStore } from "@/store/useWeeklyStore";
import type { DayId } from "@/types";

type Props = {
  dayId: DayId;
  isToday: boolean;
};

export function TaskComposer({ dayId, isToday }: Props) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const addTask = useWeeklyStore((state) => state.addTask);

  function submit() {
    if (!value.trim()) return;
    addTask(dayId, value);
    setValue("");
  }

  return (
    <div
      className={clsx(
        "flex items-center gap-2 rounded-xl px-3 py-2 transition-all duration-200",
        focused
          ? isToday
            ? "bg-shark/10 ring-1 ring-shark/40 shadow-glow"
            : "bg-white/[0.05] ring-1 ring-shark/30"
          : isToday
            ? "bg-shark/[0.06]"
            : "bg-white/[0.03]"
      )}
    >
      <span
        aria-hidden
        className={clsx(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[14px] leading-none transition-transform duration-200",
          focused && "rotate-90",
          isToday ? "text-shark-soft" : "text-steel-dark"
        )}
      >
        +
      </span>
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            submit();
          }
        }}
        placeholder="nova tarefa..."
        className={clsx(
          "min-w-0 flex-1 bg-transparent text-[14px] leading-snug outline-none placeholder:italic",
          isToday
            ? "text-foam placeholder:text-steel-dark caret-cyan"
            : "text-foam placeholder:text-steel-dark caret-shark-soft"
        )}
      />
      <AnimatePresence>
        {value.trim().length > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            type="button"
            onClick={submit}
            className="focus-ring shrink-0 rounded-md bg-shark px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white transition-colors hover:bg-shark-deep"
          >
            add
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
