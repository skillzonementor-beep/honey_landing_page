"use client";

import {
  ArrowUpRight,
  Building2,
  Check,
  Gift,
  PackageCheck,
} from "lucide-react";
import { motion } from "motion/react";
import { useInquirySelection } from "@/components/MotionProvider";
import { CORPORATE_SOLUTIONS } from "@/lib/product-data";

const EASE_CORPORATE = [0.22, 1, 0.36, 1] as const;

const SOLUTION_ICONS = {
  retail: PackageCheck,
  gifting: Gift,
  wholesale: Building2,
} as const;

export function SolutionsSection() {
  const { selectInquiryType } = useInquirySelection();

  return (
    <section
      id="solutions"
      className="border-b border-line bg-canvas py-22 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-amber-deep uppercase">
              Commercial Programs
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
              Built to scale across{" "}
              <span className="font-serif font-normal italic text-amber-deep">
                every channel.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.7] text-ink-secondary">
            Direct harvest contracts and dedicated trade account support ensure
            dependable margins, compliance, and on-time global delivery.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CORPORATE_SOLUTIONS.map((solution, idx) => {
            const Icon =
              SOLUTION_ICONS[solution.id as keyof typeof SOLUTION_ICONS] ??
              PackageCheck;

            return (
              <motion.article
                key={solution.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                whileHover={{ y: -5 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: EASE_CORPORATE,
                }}
                className="group flex flex-col justify-between rounded-3xl border border-line bg-elevated p-8 transition-colors hover:border-amber-primary/50 hover:shadow-[0_24px_48px_-28px_rgba(23,19,14,0.22)]"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-canvas text-ink transition-colors group-hover:border-amber-primary/40 group-hover:bg-amber-soft group-hover:text-amber-deep">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <p className="mt-6 text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
                    {solution.tagline}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-ink">
                    {solution.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                    {solution.description}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-line pt-6">
                    {solution.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-ink-secondary"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-primary"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    selectInquiryType(solution.inquiryType);
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-8 inline-flex w-full items-center justify-between rounded-full border border-line-strong px-5 py-3 text-xs font-semibold tracking-[0.06em] text-ink uppercase transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-canvas"
                >
                  <span>{solution.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
