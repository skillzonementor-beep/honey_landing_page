"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { TRACEABILITY_STEPS } from "@/lib/product-data";

const EASE_CORPORATE = [0.22, 1, 0.36, 1] as const;

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      className="border-b border-line bg-elevated py-22 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-amber-deep uppercase">
            End-to-End Traceability
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
            Four disciplined steps from{" "}
            <span className="font-serif font-normal italic text-amber-deep">
              apiary to seal.
            </span>
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-ink-secondary">
            Every jar carries a permanent lot number linking straight back to
            its harvest origin, extraction temperature log, and laboratory
            authenticity report.
          </p>
        </div>

        <div ref={containerRef} className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute top-[19px] right-0 left-0 hidden h-px bg-line lg:block"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleX: lineScaleX }}
            className="absolute top-[19px] right-0 left-0 hidden h-[2px] origin-left bg-amber-primary lg:block"
          />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {TRACEABILITY_STEPS.map((item, idx) => (
              <motion.article
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.09,
                  ease: EASE_CORPORATE,
                }}
                className="relative flex flex-col"
              >
                <div className="flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-elevated text-xs font-bold tracking-[0.06em] text-ink">
                    {item.step}
                  </span>
                  <span className="rounded-full bg-amber-soft px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-amber-deep uppercase">
                    {item.metric}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
