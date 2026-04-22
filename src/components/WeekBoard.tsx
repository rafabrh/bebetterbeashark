"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { DAY_ORDER, getTodayId } from "@/lib/days";
import { DayCard } from "@/components/DayCard";
import type { DayId } from "@/types";

export function WeekBoard() {
  const [today, setToday] = useState<DayId | null>(null);

  useEffect(() => {
    setToday(getTodayId());
    const t = setInterval(() => setToday(getTodayId()), 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      aria-label="Semana completa"
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-7"
    >
      {DAY_ORDER.map((id, i) => (
        <DayCard
          key={id}
          id={id}
          isToday={today === id}
          position={i}
        />
      ))}
    </motion.section>
  );
}
