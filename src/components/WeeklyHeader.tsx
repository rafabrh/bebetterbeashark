"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { DAY_ORDER } from "@/lib/days";
import { useWeeklyStore } from "@/store/useWeeklyStore";

const MOTIVATIONAL_MESSAGES = [
  "Tubarões não esperam a maré — eles criam a corrente.",
  "Cada tarefa concluída é um passo mais fundo no oceano.",
  "Predadores não descansam até dominar o território.",
  "A disciplina do tubarão: atacar, avançar, repetir.",
];

function getMotivationalMessage(pct: number, remaining: number, total: number) {
  if (remaining === 0 && total > 0) {
    return "Semana dominada. Tubarões descansam, mas nunca param.";
  }
  if (total === 0) {
    return "Nenhuma tarefa ainda. Comece a caçar.";
  }
  if (pct >= 75) {
    return "Quase lá — o tubarão sente o sangue na água.";
  }
  if (pct >= 50) {
    return `${remaining} ${remaining === 1 ? "tarefa" : "tarefas"} para devorar. Continue atacando.`;
  }
  // Rotate messages based on day of week
  const dayIndex = new Date().getDay();
  const msg = MOTIVATIONAL_MESSAGES[dayIndex % MOTIVATIONAL_MESSAGES.length];
  return `${remaining} ${remaining === 1 ? "tarefa" : "tarefas"} para devorar. ${msg}`;
}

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
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.32em] text-shark-soft">
          ▸ Sua missão desta semana
        </p>
        <h2 className="text-[44px] font-bold leading-[1.02] tracking-tight sm:text-[60px] lg:text-[72px]">
          <span className="text-foam-white">Domine </span>
          <span className="text-gradient">sua semana.</span>
          <br />
          <span className="text-steel">Sem desculpas, </span>
          <span className="relative">
            <span className="text-cyan">sem limites</span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-shark to-cyan"
            />
          </span>
          <span className="text-steel">.</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="card-glow relative rounded-2xl border border-shark/15 bg-deep/80 p-6 shadow-card backdrop-blur-sm"
      >
        <div className="absolute -top-3 left-6 rounded-full border border-shark/20 bg-abyss px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-shark-soft">
          Progresso geral
        </div>

        <div className="flex items-baseline gap-2">
          <motion.span
            key={pct}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="text-[64px] font-bold leading-none text-foam-white num-tabular"
            suppressHydrationWarning
          >
            {hasHydrated ? pct : 0}
          </motion.span>
          <span className="text-2xl text-steel">%</span>
          <span className="ml-auto text-right font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
            <span suppressHydrationWarning>{hasHydrated ? done : 0}</span>{" "}
            concluídas
            <br />
            de <span suppressHydrationWarning>{hasHydrated ? total : 0}</span>{" "}
            totais
          </span>
        </div>

        <div className="relative mt-5 h-[10px] w-full overflow-hidden rounded-full bg-shark/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${hasHydrated ? pct : 0}%` }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-shark to-cyan"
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
          {getMotivationalMessage(pct, remaining, total)}
        </p>
      </motion.div>
    </section>
  );
}
