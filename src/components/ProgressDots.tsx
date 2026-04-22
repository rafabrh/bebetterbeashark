"use client";

import clsx from "clsx";
import { motion } from "motion/react";

type Props = {
  done: number;
  total: number;
  isToday: boolean;
};

export function ProgressDots({ done, total, isToday }: Props) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="mt-4">
      <div className="flex items-baseline justify-between">
        <span
          className={clsx(
            "font-mono text-[10px] uppercase tracking-[0.22em]",
            isToday ? "text-steel" : "text-steel-dark"
          )}
        >
          {total === 0 ? "nenhuma tarefa" : `${done} de ${total} concluídas`}
        </span>
        <motion.span
          key={pct}
          initial={{ scale: 1.2, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className={clsx(
            "text-[13px] font-medium num-tabular",
            isToday ? "text-cyan" : "text-shark-soft"
          )}
        >
          {pct}%
        </motion.span>
      </div>

      <div
        className={clsx(
          "relative mt-2 h-[5px] overflow-hidden rounded-full",
          isToday ? "bg-shark/15" : "bg-white/[0.06]"
        )}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={clsx(
            "absolute inset-y-0 left-0 rounded-full",
            isToday
              ? "bg-gradient-to-r from-shark to-cyan"
              : "bg-gradient-to-r from-shark-deep to-shark-soft"
          )}
        />
        {/* Shimmer on progress */}
        {pct > 0 && (
          <div
            className="pointer-events-none absolute inset-y-0 left-0 rounded-full opacity-30"
            style={{
              width: `${pct}%`,
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
              backgroundSize: "200% 100%",
              animation: "shimmer 2.4s linear infinite",
            }}
          />
        )}
      </div>
    </div>
  );
}
