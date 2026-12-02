"use client";

import { motion, useReducedMotion } from "framer-motion";
import { NovaLogo } from "./NovaLogo";
import { easeOut } from "@/lib/motion";

const navLinks = [
  { label: "Product", href: "#" },
  { label: "Features", href: "#" },
  { label: "Developers", href: "#" },
  { label: "Pricing", href: "#" },
];

export function HeroNavbar() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      className="relative z-20 w-full"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-6 lg:px-8">
        <NovaLogo />

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-[13px] font-medium text-nova-text-secondary/90 transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#"
            className="hidden text-[13px] font-medium text-nova-text-secondary transition-colors duration-300 hover:text-white sm:inline"
          >
            Log in
          </a>
          <a
            href="#"
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-medium text-white backdrop-blur-sm transition-all duration-300 hover:border-white/25 hover:bg-white/10"
          >
            Get started
          </a>
        </div>
      </nav>
    </motion.header>
  );
}