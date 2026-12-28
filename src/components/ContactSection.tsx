"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { type FormEvent, useState } from "react";
import { useInquirySelection } from "@/components/MotionProvider";

const INQUIRY_OPTIONS = [
  "Retail & Distribution",
  "Executive Gifting",
  "Bulk & Foodservice",
] as const;

export function ContactSection() {
  const { inquiryType, selectInquiryType } = useInquirySelection();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [volume, setVolume] = useState("24–100 units");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-obsidian py-22 text-canvas lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-amber-primary/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-amber-bright uppercase">
            Trade & Procurement Desk
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-canvas">
            Evaluate a sample lot{" "}
            <span className="font-serif font-normal italic text-amber-bright">
              within 48 hours.
            </span>
          </h2>
          <p className="mt-5 text-sm leading-[1.75] text-canvas/70">
            Receive our faceted reserve tasting jar alongside the current
            harvest Certificate of Analysis, wholesale tier pricing, and
            regional freight estimates.
          </p>

          <div className="mt-10 flex items-center gap-5 rounded-2xl border border-canvas/10 bg-obsidian-soft p-4">
            <div className="relative h-20 w-20 shrink-0">
              <Image
                src="/sweet-golden-honey.png"
                alt="Aurelia sample jar"
                fill
                sizes="80px"
                className="object-contain"
              />
            </div>
            <div>
              <div className="text-xs font-semibold tracking-[0.12em] text-amber-bright uppercase">
                Complimentary Trade Kit
              </div>
              <div className="mt-1 text-sm font-medium text-canvas">
                250 g Reserve Jar + Full Lab COA
              </div>
              <div className="mt-0.5 text-xs text-canvas/60">
                Dispatched via tracked courier worldwide
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-canvas/12 bg-obsidian-soft p-8 lg:col-span-7 lg:p-10">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-[340px] flex-col items-start justify-center"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-primary/20 text-amber-bright">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-canvas">
                  Sample request received
                </h3>
                <p className="mt-3 max-w-md text-sm leading-[1.7] text-canvas/70">
                  Thank you, <span className="text-canvas">{name}</span>. Your{" "}
                  <span className="text-amber-bright">{inquiryType}</span>{" "}
                  inquiry for <span className="text-canvas">{company}</span> has
                  been captured in this preview workflow. No external message
                  was sent.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setCompany("");
                    setEmail("");
                  }}
                  className="mt-8 rounded-full border border-canvas/25 px-6 py-2.5 text-xs font-semibold tracking-[0.08em] text-canvas uppercase transition-colors hover:border-amber-bright hover:text-amber-bright"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <div>
                  <span className="block text-[11px] font-semibold tracking-[0.14em] text-canvas/65 uppercase">
                    Program Interest
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {INQUIRY_OPTIONS.map((option) => {
                      const active = inquiryType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => selectInquiryType(option)}
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                            active
                              ? "border-amber-bright bg-amber-bright text-obsidian"
                              : "border-canvas/15 bg-transparent text-canvas/75 hover:border-canvas/35 hover:text-canvas"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-canvas/65 uppercase">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Patel"
                      className="mt-2 w-full rounded-xl border border-canvas/15 bg-obsidian/70 px-4 py-3 text-sm text-canvas placeholder:text-canvas/35 focus:border-amber-bright focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-canvas/65 uppercase">
                      Company
                    </span>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Meridian Hospitality"
                      className="mt-2 w-full rounded-xl border border-canvas/15 bg-obsidian/70 px-4 py-3 text-sm text-canvas placeholder:text-canvas/35 focus:border-amber-bright focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-canvas/65 uppercase">
                      Work Email
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      className="mt-2 w-full rounded-xl border border-canvas/15 bg-obsidian/70 px-4 py-3 text-sm text-canvas placeholder:text-canvas/35 focus:border-amber-bright focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-canvas/65 uppercase">
                      Estimated Quarterly Volume
                    </span>
                    <select
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-canvas/15 bg-obsidian px-4 py-3 text-sm text-canvas focus:border-amber-bright focus:outline-none"
                    >
                      <option value="24–100 units">24–100 units</option>
                      <option value="100–500 units">100–500 units</option>
                      <option value="500+ units / Executive sets">
                        500+ units / Executive sets
                      </option>
                      <option value="Bulk drums (500 kg+)">
                        Bulk drums (500 kg+)
                      </option>
                    </select>
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-canvas/55">
                    Demo preview — validates & confirms locally in your browser.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-amber-bright px-7 py-3.5 text-xs font-semibold tracking-[0.08em] text-obsidian uppercase transition-colors hover:bg-canvas"
                  >
                    Request Trade Kit
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
