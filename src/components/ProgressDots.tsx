"use client";

import clsx from "clsx";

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
          {total === 0 ? "nenhuma tarefa" : `${done} de ${total} conclu\u00eddas`}
        </span>
        <span
          className={clsx(
            "text-[13px] font-medium num-tabular",
            isToday ? "text-cyan" : "text-shark-soft"
          )}
        >
          {pct}%
        </span>
      </div>

      <div
        className={clsx(
          "relative mt-2 h-[5px] overflow-hidden rounded-full",
          isToday ? "bg-shark/15" : "bg-white/[0.06]"
        )}
      >
        <div
          className={clsx(
            "absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
            isToday
              ? "bg-gradient-to-r from-shark to-cyan"
              : "bg-gradient-to-r from-shark-deep to-shark-soft"
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
