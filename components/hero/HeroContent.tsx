"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { easeOut, lineReveal, staggerContainer } from "@/lib/motion";

const headlineLines = [
  "Think less about code.",
  "Build more with it.",
];

export function HeroContent() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative z-10 mx-auto max-w-4xl px-5 pt-10 text-center sm:px-6 sm:pt-14 lg:pt-16"
      variants={reduceMotion ? undefined : staggerContainer}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
    >
      <motion.p
        className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-nova-light-2 sm:text-xs"
        variants={reduceMotion ? undefined : lineReveal}
        transition={{ duration: 0.5, ease: easeOut }}
      >
        Introducing NOVA Workspace
      </motion.p>

      <motion.h1
        className="text-balance"
        variants={
          reduceMotion
            ? undefined
            : {
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.12, delayChildren: 0.08 },
                },
              }
        }
        initial={reduceMotion ? false : undefined}
      >
        {headlineLines.map((line, index) => (
          <motion.span
            key={line}
            className={`block text-[clamp(2rem,5.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] ${
              index === 1
                ? "bg-gradient-to-r from-nova-electric-3 via-nova-light-2 to-white bg-clip-text text-transparent"
                : "text-white"
            }`}
            variants={reduceMotion ? undefined : lineReveal}
          >
            {line}
          </motion.span>
        ))}
      </motion.h1>

      <motion.p
        className="mx-auto mt-6 max-w-2xl text-pretty text-[15px] leading-relaxed text-nova-text-secondary/85 sm:mt-8 sm:text-base sm:leading-relaxed"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.6, ease: easeOut }}
      >
        An intelligent workspace that brings your code, context, and creative
        flow together. Everything you need to turn ideas into working software.
      </motion.p>

      <motion.div
        className="mt-9 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.55, ease: easeOut }}
      >
        <motion.a
          href="#"
          className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-nova-electric to-nova-electric-2 px-7 py-3.5 text-center text-[14px] font-semibold text-white shadow-nova-glow sm:w-auto"
          whileHover={reduceMotion ? undefined : { scale: 1.02 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.25 }}
        >
          <span className="relative z-10">Explore NOVA</span>
          <span className="absolute inset-0 bg-gradient-to-r from-nova-electric-2 to-nova-electric-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </motion.a>

        <motion.a
          href="#"
          className="group flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-[14px] font-medium text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/30 hover:bg-white/10 sm:w-auto"
          whileHover={reduceMotion ? undefined : { scale: 1.02 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.25 }}
        >
          <Play className="h-4 w-4 text-nova-light transition-transform duration-300 group-hover:scale-110" />
          Watch the experience
        </motion.a>
      </motion.div>
    </motion.div>
  );
}