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

const EMPTY_MESSAGES = [
  { main: "Águas calmas por aqui.", sub: "adicione sua primeira tarefa" },
  { main: "Nenhuma presa à vista.", sub: "lance a isca abaixo" },
  { main: "Território livre.", sub: "marque seu território" },
  { main: "Oceano aberto.", sub: "comece a caçar" },
];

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
  const emptyMsg = EMPTY_MESSAGES[position % EMPTY_MESSAGES.length];

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.6,
        delay: 0.06 * position,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -2,
        transition: { duration: 0.25, ease: "easeOut" },
      }}
      className={clsx(
        "group card-glow relative flex flex-col overflow-hidden rounded-[22px] transition-all duration-300",
        "ocean-texture",
        isToday
          ? "border border-shark/40 bg-deep shadow-card-today ring-1 ring-shark/20"
          : "border border-white/[0.06] bg-deep/70 shadow-card hover:border-shark/20 hover:shadow-card-hover"
      )}
    >
      {/* Today indicator with pulse */}
      {isToday && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 + 0.06 * position, type: "spring" }}
          aria-hidden
          className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-shark px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.24em] text-white shadow-glow"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/80" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          hoje
        </motion.span>
      )}

      {/* Subtle top accent line for today */}
      {isToday && (
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-shark to-transparent" />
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
              "text-[64px] font-light leading-none transition-colors duration-500",
              isToday
                ? "text-shark/20 group-hover:text-shark/30"
                : "text-white/[0.04] group-hover:text-shark/10"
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
          "mx-5 h-px transition-colors duration-300",
          isToday ? "bg-shark/20" : "bg-white/[0.06] group-hover:bg-shark/10"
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
          <motion.li
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={clsx(
              "mx-2 mt-1 rounded-xl border border-dashed px-4 py-6 text-center",
              isToday
                ? "border-shark/25 text-steel"
                : "border-white/10 text-steel-dark"
            )}
          >
            <p className="text-sm">{emptyMsg.main}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em]">
              {emptyMsg.sub}
            </p>
          </motion.li>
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
            limpar concluídas · {done}
          </button>
        )}
      </div>

      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
          >
            <span className="mt-2 rounded-full bg-gradient-to-r from-shark/20 to-cyan/20 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-cyan shadow-glow-cyan">
              dia dominado
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
