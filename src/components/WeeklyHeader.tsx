"use client";

import { useMemo } from "react";
import { DAY_ORDER } from "@/lib/days";
import { useWeeklyStore } from "@/store/useWeeklyStore";

export function WeeklyHeader() {
  const hasHydrated = useWeeklyStore((state) => state._hasHydrated);
  const days = useWeeklyStore((state) => state.days);

  const { total, done } = useMemo(() => {
    let total = 0;
    let done = 0;

    for (const id of DAY_ORDER) {
      const tasks = days[id].tasks;
      total += tasks.length;
      done += tasks.filter((task) => task.completed).length;
    }

    return { total, done };
  }, [days]);

  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  const remaining = total - done;

  return (
    <section className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
      <div>
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.32em] text-shark-soft">
          Shark Mindset
        </p>
        <h2 className="text-[44px] font-bold leading-[1.02] tracking-tight sm:text-[60px] lg:text-[72px]">
          <span className="text-foam-white">Domine </span>
          <span className="text-gradient">sua semana.</span>
          <br />
          <span className="text-steel">Sem desculpas, </span>
          <span className="relative">
            <span className="text-cyan">sem limites</span>
            <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-shark to-cyan" />
          </span>
          <span className="text-steel">.</span>
        </h2>
      </div>

      <div className="relative rounded-2xl border border-shark/15 bg-deep/80 p-6 shadow-card backdrop-blur-sm">
        <div className="absolute -top-3 left-6 rounded-full border border-shark/20 bg-abyss px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-shark-soft">
          Progresso geral
        </div>

        <div className="flex items-baseline gap-2">
          <span
            className="text-[64px] font-bold leading-none text-foam-white num-tabular"
            suppressHydrationWarning
          >
            {hasHydrated ? pct : 0}
          </span>
          <span className="text-2xl text-steel">%</span>
          <span className="ml-auto text-right font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
            <span suppressHydrationWarning>{hasHydrated ? done : 0}</span>{" "}
            conclu\u00eddas
            <br />
            de <span suppressHydrationWarning>{hasHydrated ? total : 0}</span>{" "}
            totais
          </span>
        </div>

        <div className="relative mt-5 h-[10px] w-full overflow-hidden rounded-full bg-shark/10">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-shark to-cyan transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${hasHydrated ? pct : 0}%` }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 rounded-full opacity-40"
            style={{
              width: `${hasHydrated ? pct : 0}%`,
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)",
              backgroundSize: "200% 100%",
              animation: "shimmer 2.4s linear infinite",
            }}
          />
        </div>

        <p className="mt-4 text-sm text-steel">
          {remaining === 0 && total > 0
            ? "Semana dominada. Tubar\u00f5es descansam, mas nunca param."
            : total === 0
              ? "Nenhuma tarefa ainda. Comece a ca\u00e7ar."
              : `${remaining} ${remaining === 1 ? "tarefa" : "tarefas"} para devorar.`}
        </p>
      </div>
    </section>
  );
}
