"use client";

import { useMemo, useRef } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { DAY_META } from "@/lib/days";
import { ProgressDots } from "@/components/ProgressDots";
import { TaskComposer } from "@/components/TaskComposer";
import { TaskItem } from "@/components/TaskItem";
import { useWeeklyStore } from "@/store/useWeeklyStore";
import type { DayId } from "@/types";

type Props = {
  id: DayId;
  isToday: boolean;
  position: number;
};

export function DayCard({ id, isToday, position }: Props) {
  const hasHydrated = useWeeklyStore((state) => state._hasHydrated);
  const tasks = useWeeklyStore((state) => state.days[id].tasks);
  const clearCompleted = useWeeklyStore((state) => state.clearCompleted);
  const cardRef = useRef<HTMLElement>(null);

  const meta = DAY_META[id];
  const total = tasks.length;
  const done = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );
  const allDone = total > 0 && done === total;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: 0.06 * position,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={clsx(
        "group relative flex flex-col overflow-hidden rounded-[22px] transition-all duration-300",
        "ocean-texture",
        isToday
          ? "border border-shark/40 bg-deep shadow-card-today ring-1 ring-shark/20"
          : "border border-white/[0.06] bg-deep/70 shadow-card hover:border-shark/20 hover:shadow-card-hover"
      )}
    >
      {isToday && (
        <span
          aria-hidden
          className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-shark px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.24em] text-white"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/80" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          hoje
        </span>
      )}

      <header className="relative px-5 pb-4 pt-5">
        <div className="flex items-start justify-between">
          <div>
            <p
              className={clsx(
                "font-mono text-[10px] uppercase tracking-[0.28em]",
                isToday ? "text-shark-soft" : "text-steel-dark"
              )}
            >
              Dia {position + 1} / 7
            </p>
            <h3 className="mt-1 text-[36px] font-bold leading-none tracking-tight text-foam-white">
              {meta.full}
            </h3>
          </div>

          <span
            aria-hidden
            className={clsx(
              "text-[64px] font-light leading-none",
              isToday ? "text-shark/20" : "text-white/[0.04]"
            )}
          >
            {meta.letter}
          </span>
        </div>

        <ProgressDots done={done} total={total} isToday={isToday} />
      </header>

      <div
        aria-hidden
        className={clsx(
          "mx-5 h-px",
          isToday ? "bg-shark/20" : "bg-white/[0.06]"
        )}
      />

      <ul className="flex flex-col gap-1 px-2.5 py-3 scrollbar-thin">
        <AnimatePresence initial={false}>
          {hasHydrated &&
            tasks.map((task) => (
              <TaskItem
                key={task.id}
                dayId={id}
                task={task}
                isToday={isToday}
                containerRef={cardRef}
              />
            ))}
        </AnimatePresence>

        {hasHydrated && tasks.length === 0 && (
          <li
            className={clsx(
              "mx-2 mt-1 rounded-xl border border-dashed px-4 py-6 text-center",
              isToday
                ? "border-shark/25 text-steel"
                : "border-white/10 text-steel-dark"
            )}
          >
            <p className="text-sm">nada por aqui ainda.</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em]">
              escreva a primeira tarefa abaixo
            </p>
          </li>
        )}
      </ul>

      <div className="mt-auto px-4 pb-4">
        <TaskComposer dayId={id} isToday={isToday} />
        {done > 0 && (
          <button
            type="button"
            onClick={() => clearCompleted(id)}
            className={clsx(
              "focus-ring mt-2 w-full rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors",
              isToday
                ? "text-steel hover:bg-shark/10 hover:text-shark-soft"
                : "text-steel-dark hover:bg-white/5 hover:text-foam"
            )}
          >
            limpar conclu\u00eddas · {done}
          </button>
        )}
      </div>

      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
          >
            <span className="mt-2 rounded-full bg-shark/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-shark-soft">
              dia dominado
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
