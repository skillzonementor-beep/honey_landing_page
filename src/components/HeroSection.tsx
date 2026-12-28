"use client";

import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { HERO_METRICS } from "@/lib/product-data";

const EASE_CORPORATE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const jarY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const jarScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      id="origin"
      ref={sectionRef}
      className="relative overflow-x-clip border-b border-line bg-canvas bg-architectural-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-primary/35 to-transparent"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 py-16 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-22">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_CORPORATE }}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-elevated/90 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-amber-deep uppercase shadow-xs"
          >
            <ShieldCheck
              className="h-3.5 w-3.5 text-amber-primary"
              aria-hidden="true"
            />
            Single-Origin • ISO 22000 Certified
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE_CORPORATE }}
            className="mt-7 text-[clamp(2.65rem,5vw,4.5rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-ink"
          >
            Golden honey,{" "}
            <span className="font-serif font-normal italic text-amber-deep">
              verified
            </span>{" "}
            for modern enterprise.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE_CORPORATE }}
            className="mt-6 max-w-xl text-[17px] leading-[1.68] text-ink-secondary"
          >
            Cold-extracted from protected wildflower apiaries, sealed under
            brushed brass, and screened via NMR spectroscopy for uncompromised
            purity across retail, hospitality, and corporate gifting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE_CORPORATE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-canvas transition-colors hover:bg-amber-deep"
            >
              Request Trade Quote
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#purity"
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-elevated px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              View Specifications
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: EASE_CORPORATE }}
            className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-7"
          >
            {HERO_METRICS.map((item, idx) => (
              <div key={item.label} className={idx === 0 ? "pr-5" : "px-5"}>
                <div className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[26px]">
                  {item.value}
                </div>
                <div className="mt-1 text-xs font-medium text-ink-muted">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
          <div className="relative flex aspect-square w-full max-w-[540px] items-center justify-center">
            <div
              aria-hidden="true"
              className="amber-halo absolute inset-4 rounded-full"
            />

            <motion.div
              aria-hidden="true"
              style={{ rotate: ringRotate }}
              className="absolute inset-8 rounded-full border border-line-strong/70 border-dashed"
            />
            <div
              aria-hidden="true"
              className="absolute inset-16 rounded-full border border-line/80"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE_CORPORATE }}
              style={{ y: jarY, scale: jarScale }}
              className="relative z-10 w-[82%] max-w-[430px]"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 6.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/sweet-golden-honey.png"
                  alt="Aurelia single-origin golden honey in a faceted glass jar with a brushed gold tamper-evident lid"
                  width={960}
                  height={960}
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 420px, 460px"
                  className="h-auto w-full select-none drop-shadow-[0_32px_44px_rgba(140,75,8,0.2)]"
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: EASE_CORPORATE }}
              className="absolute bottom-14 left-0 z-20 hidden rounded-2xl border border-line bg-elevated/95 px-4 py-3 shadow-[0_14px_30px_-14px_rgba(23,19,14,0.18)] backdrop-blur-sm sm:block"
            >
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
                <span className="h-2 w-2 rounded-full bg-amber-bright" />
                Batch Certified
              </div>
              <div className="mt-1 text-sm font-semibold text-ink">
                Lot #AU-2026-09
              </div>
              <div className="text-[11px] text-ink-secondary">
                NMR Authentic • Grade A
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.5, ease: EASE_CORPORATE }}
              className="absolute top-16 right-0 z-20 hidden rounded-2xl border border-line bg-elevated/95 px-4 py-3 shadow-[0_14px_30px_-14px_rgba(23,19,14,0.18)] backdrop-blur-sm sm:block"
            >
              <div className="text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
                Refractive Brix
              </div>
              <div className="mt-0.5 text-lg font-semibold tracking-tight text-ink">
                81.4 °Bx
              </div>
              <div className="text-[11px] text-amber-deep">
                Raw cold-extracted
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
