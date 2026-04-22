"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const MONTHS = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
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
  const week = now ? `Semana n\u00ba ${isoWeek(now)}` : "Semana --";

  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-shark/20 pb-6 pt-8">
      <div className="flex items-center gap-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-deep p-1">
          <Image
            src="/logo-shk.png"
            alt="SHK GROUP"
            fill
            className="object-contain p-1"
          />
        </div>

        <div className="flex flex-col leading-none">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-shark-soft">
            Software · Hub · Knowledge
          </span>
          <h1 className="text-3xl font-bold tracking-tight sm:text-[34px]">
            <span className="text-gradient">SHK GROUP</span>
          </h1>
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
            Shark Mindset
          </span>
        </div>
      </div>

      <div className="flex items-end gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-steel-dark">
        <div className="hidden text-right sm:block">
          <div className="text-shark-glow/60">Planejador Semanal</div>
          <div className="text-steel">Modo Predador</div>
        </div>
        <div className="text-right">
          <div className="text-shark-glow/60">{week}</div>
          <div className="text-foam num-tabular">{date}</div>
        </div>
      </div>
    </header>
  );
}
