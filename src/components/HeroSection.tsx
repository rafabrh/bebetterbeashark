"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section className="relative flex h-[85vh] min-h-[520px] max-h-[900px] items-end overflow-hidden">
      {/* Shark background image */}
      <div className="absolute inset-0">
        <Image
          src="/shark-main.jpg"
          alt="Tubarões nadando em formação — mentalidade predadora"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        {/* Multi-layer gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/20 via-transparent to-abyss" />
        <div className="absolute inset-0 bg-gradient-to-r from-abyss/50 via-transparent to-abyss/30" />
        {/* Bottom fade into content */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-abyss via-abyss/90 to-transparent" />
      </div>

      {/* Animated scan line for cinematic feel */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.015] mix-blend-overlay ocean-texture" />
        <div className="scan-line absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 pb-16 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/80"
          >
            ▸ Shark Mindset — Planejador Semanal
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.5rem,8vw,5.5rem)] font-bold leading-[0.95] tracking-tight"
          >
            <span className="text-foam-white">Na água,</span>
            <br />
            <span className="text-gradient">quem domina</span>
            <br />
            <span className="text-foam-white/60">é o tubarão.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-6 max-w-md text-base leading-relaxed text-steel-light/70"
          >
            Planeje cada dia com a precisão de um predador.
            <br />
            Sem hesitação. Sem desperdício. Sem limites.
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="mt-10 flex items-center gap-3"
        >
          <div className="flex h-8 w-5 items-start justify-center rounded-full border border-foam/20 p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-cyan/60"
            />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-steel-dark">
            role para planejar
          </span>
        </motion.div>
      </div>
    </section>
  );
}
