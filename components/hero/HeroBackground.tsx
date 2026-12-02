"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(
              180deg,
              #050608 0%,
              #080C13 12%,
              #0B1220 22%,
              #071B42 42%,
              #0C2F68 58%,
              #104A9B 72%,
              #1266D8 82%,
              #368CFF 90%,
              #A8D2FF 96%,
              #DCEBFF 100%
            )
          `,
        }}
      />

      <motion.div
        className="absolute -left-[20%] top-[15%] h-[55%] w-[70%] rounded-full opacity-40 blur-[100px]"
        style={{ background: "radial-gradient(circle, #176BFF 0%, transparent 70%)" }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 24, 0],
                y: [0, 16, 0],
                opacity: [0.35, 0.45, 0.35],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute -right-[10%] top-[35%] h-[45%] w-[55%] rounded-full opacity-30 blur-[90px]"
        style={{ background: "radial-gradient(circle, #0C2F68 0%, transparent 65%)" }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -20, 0],
                opacity: [0.25, 0.35, 0.25],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        className="absolute inset-x-0 bottom-0 h-[40%]"
        style={{
          background: `
            linear-gradient(
              to top,
              rgba(220, 235, 255, 0.35) 0%,
              rgba(168, 210, 255, 0.15) 35%,
              transparent 100%
            )
          `,
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}