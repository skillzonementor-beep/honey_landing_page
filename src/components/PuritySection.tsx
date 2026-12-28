"use client";

import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { PRODUCT_FORMATS, type ProductFormat } from "@/lib/product-data";

const EASE_CORPORATE = [0.22, 1, 0.36, 1] as const;

export function PuritySection() {
  const [activeId, setActiveId] = useState<ProductFormat["id"]>("signature");

  const activeFormat =
    PRODUCT_FORMATS.find((item) => item.id === activeId) ?? PRODUCT_FORMATS[0];

  return (
    <section
      id="purity"
      className="border-b border-line bg-canvas py-22 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-amber-deep uppercase">
              Product Specifications
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
              Precision transparency,{" "}
              <span className="font-serif font-normal italic text-amber-deep">
                by format.
              </span>
            </h2>
            <p className="mt-4 text-base leading-[1.68] text-ink-secondary">
              Select a commercial format below to inspect laboratory benchmarks,
              minimum order quantities, and packaging specifications.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Product formats"
            className="inline-flex w-fit flex-wrap gap-1 rounded-full border border-line bg-elevated p-1.5"
          >
            {PRODUCT_FORMATS.map((format) => {
              const isActive = format.id === activeId;
              return (
                <button
                  key={format.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(format.id)}
                  className={`relative rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.04em] transition-colors ${
                    isActive
                      ? "text-canvas"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFormatTab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{format.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="relative flex min-h-[420px] flex-col items-center justify-between overflow-hidden rounded-3xl border border-line bg-muted/65 p-8 lg:col-span-5 lg:p-10">
            <div className="flex w-full items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
              <span>{activeFormat.code}</span>
              <span className="inline-flex items-center gap-1.5 text-amber-deep">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Lab Cleared
              </span>
            </div>

            <div className="relative my-6 flex w-full max-w-[300px] items-center justify-center">
              <div
                aria-hidden="true"
                className="amber-halo absolute inset-0 scale-125 rounded-full"
              />
              <motion.div
                animate={{ scale: activeFormat.imageScale }}
                transition={{ duration: 0.5, ease: EASE_CORPORATE }}
                className="relative z-10 w-full"
              >
                <Image
                  src="/sweet-golden-honey.png"
                  alt="Aurelia faceted glass golden honey jar"
                  width={720}
                  height={720}
                  sizes="(max-width: 1024px) 280px, 320px"
                  className="h-auto w-full select-none drop-shadow-[0_24px_34px_rgba(140,75,8,0.18)]"
                />
              </motion.div>
            </div>

            <div className="grid w-full grid-cols-2 gap-4 border-t border-line-strong/60 pt-5">
              <div>
                <div className="text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
                  Standard Volume
                </div>
                <div className="mt-1 text-sm font-semibold text-ink">
                  {activeFormat.volume}
                </div>
              </div>
              <div className="border-l border-line-strong/60 pl-4">
                <div className="text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
                  Minimum Order
                </div>
                <div className="mt-1 text-sm font-semibold text-ink">
                  {activeFormat.moq}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-line bg-elevated p-8 lg:col-span-7 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFormat.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EASE_CORPORATE }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-6">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
                      {activeFormat.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-[1.7] text-ink-secondary">
                      {activeFormat.subtitle}
                    </p>
                  </div>
                </div>

                <dl className="mt-2 divide-y divide-line">
                  {activeFormat.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                    >
                      <dt className="text-xs font-semibold tracking-[0.08em] text-ink-muted uppercase sm:col-span-4">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-semibold text-ink sm:col-span-4">
                        {spec.value}
                      </dd>
                      <dd className="text-xs text-ink-secondary sm:col-span-4 sm:text-right">
                        {spec.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <p className="text-xs text-ink-muted">
                Full Certificate of Analysis (COA) issued prior to dispatch.
              </p>
              <a
                href="#contact"
                className="text-xs font-semibold tracking-[0.08em] text-amber-deep uppercase underline underline-offset-4 transition-colors hover:text-ink"
              >
                Request Sample Kit →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
