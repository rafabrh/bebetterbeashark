"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8 }}
      className="mt-24 flex flex-col items-center gap-6 text-center"
    >
      {/* Wave divider */}
      <div className="w-full overflow-hidden">
        <svg
          viewBox="0 0 1200 40"
          className="w-full text-shark/10"
          preserveAspectRatio="none"
        >
          <path
            d="M0 20 Q150 0 300 20 T600 20 T900 20 T1200 20 V40 H0 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Shark silhouette accent */}
      <div className="relative h-20 w-40 opacity-[0.06]">
        <Image
          src="/shark-main.jpg"
          alt=""
          fill
          className="object-cover object-center rounded-2xl"
        />
      </div>

      <div className="dotted-divider h-[6px] w-40" />

      <div className="space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-shark-soft/60">
          "O tubarão não olha para trás — ele avança."
        </p>
        <p className="font-sans text-sm text-steel">
          &mdash; SHK GROUP &middot; Software &middot; Hub &middot; Knowledge &mdash;
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-dark">
          salvo no seu navegador &middot; 100% offline
        </p>
      </div>
    </motion.footer>
  );
}
