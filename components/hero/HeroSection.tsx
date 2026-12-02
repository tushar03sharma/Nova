"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { HeroBackground } from "./HeroBackground";
import { HeroNavbar } from "./HeroNavbar";
import { HeroContent } from "./HeroContent";
import { DeveloperDashboard } from "./DeveloperDashboard";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [4, -4]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-5, 5]),
    springConfig
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 1023px)").matches) return;

    const el = sectionRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const dashboardStyle = reduceMotion
    ? undefined
    : {
        rotateX,
        rotateY,
        transformPerspective: 1200,
        transformStyle: "preserve-3d" as const,
      };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen pb-16 sm:pb-24 lg:pb-28"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <HeroBackground />

      <div className="relative flex min-h-screen flex-col">
        <HeroNavbar />
        <HeroContent />

        <div className="relative z-10 mt-12 px-4 sm:mt-16 sm:px-6 lg:mt-20 lg:px-8">
          <DeveloperDashboard style={dashboardStyle} />
        </div>
      </div>

      <motion.div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-nova-light-2/40 to-transparent"
        aria-hidden
      />
    </section>
  );
}