"use client";

import { motion } from "motion/react";
import { CERTIFICATIONS } from "@/lib/product-data";

export function CredentialsBand() {
  return (
    <section
      aria-label="Certifications and compliance standards"
      className="border-b border-line bg-elevated"
    >
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-ink-muted uppercase">
            Independently Audited Standards
          </p>
          <p className="hidden text-xs text-ink-muted sm:block">
            Documentation delivered with every commercial shipment
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {CERTIFICATIONS.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group border-l border-line pl-4 transition-colors hover:border-amber-primary"
            >
              <div className="text-xs font-bold tracking-[0.12em] text-ink group-hover:text-amber-deep">
                {item.code}
              </div>
              <div className="mt-1 text-[13px] font-medium text-ink-secondary">
                {item.label}
              </div>
              <div className="mt-0.5 text-[11px] text-ink-muted">
                {item.sublabel}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
