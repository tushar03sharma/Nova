"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DashboardSidebar } from "./dashboard/DashboardSidebar";
import { FileExplorer } from "./dashboard/FileExplorer";
import { CodeEditor } from "./dashboard/CodeEditor";
import { DashboardAssistant } from "./dashboard/DashboardAssistant";
import { DashboardStatusBar } from "./dashboard/DashboardStatusBar";
import { easeOut } from "@/lib/motion";
import type { MotionStyle } from "framer-motion";

type DeveloperDashboardProps = {
  style?: MotionStyle;
};

export function DeveloperDashboard({ style }: DeveloperDashboardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto w-full max-w-6xl"
      style={style}
      initial={reduceMotion ? false : { opacity: 0, y: 48 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.75, ease: easeOut }}
    >
      <motion.div
        className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#0A1425]/95 shadow-nova-card backdrop-blur-md sm:rounded-2xl"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -4, 0],
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-[#080F1A] px-4 py-2.5">
          <motion.div
            className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]"
          />
          <div className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-2 text-[11px] text-nova-text-muted">
            NOVA Workspace — Project Orion
          </span>
        </div>

        <div className="flex min-h-[280px] sm:min-h-[320px] lg:min-h-[360px]">
          <DashboardSidebar />
          <FileExplorer />
          <div className="flex min-w-0 flex-1 flex-col">
            <CodeEditor />
          </div>
          <DashboardAssistant />
        </div>

        <DashboardStatusBar />
      </motion.div>

      <div
        className="pointer-events-none absolute -inset-x-8 -bottom-12 -z-10 h-32 opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(23, 107, 255, 0.35), transparent 70%)",
        }}
        aria-hidden
      />
    </motion.div>
  );
}