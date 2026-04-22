"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";

const MONTHS = [
  "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
  "Jul", "Ago", "Set", "Out", "Nov", "Dez",
];

function isoWeek(date: Date): number {
  const normalized = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = normalized.getUTCDay() || 7;
  normalized.setUTCDate(normalized.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(normalized.getUTCFullYear(), 0, 1));
  return Math.ceil(((+normalized - +yearStart) / 86400000 + 1) / 7);
}

export function Masthead() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const date = now
    ? `${now.getDate().toString().padStart(2, "0")} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`
    : "-- -- ----";
  const week = now ? `Semana nº ${isoWeek(now)}` : "Semana --";

  return (
    <motion.header
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-shark/20 pb-6 pt-8"
    >
      <div className="flex items-center gap-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-deep p-1 ring-1 ring-shark/20"
        >
          <Image
            src="/logo-shk.png"
            alt="SHK GROUP"
            fill
            className="object-contain p-1"
          />
          {/* Subtle breathing glow */}
          <div className="absolute inset-0 rounded-xl bg-shark/5 animate-breathe" />
        </motion.div>

        <div className="flex flex-col leading-none">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="font-mono text-[10px] uppercase tracking-[0.28em] text-shark-soft"
          >
            Software · Hub · Knowledge
          </motion.span>
          <h1 className="text-3xl font-bold tracking-tight sm:text-[34px]">
            <span className="text-gradient">SHK GROUP</span>
          </h1>
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan"
          >
            Shark Mindset
          </motion.span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="flex items-end gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-steel-dark"
      >
        <div className="hidden text-right sm:block">
          <div className="text-shark-glow/60">Planejador Semanal</div>
          <div className="text-steel">Modo Predador</div>
        </div>
        <div className="text-right">
          <div className="text-shark-glow/60">{week}</div>
          <div className="text-foam num-tabular">{date}</div>
        </div>
      </motion.div>
    </motion.header>
  );
}
