import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "../data/content";
import { SectionHeading, Reveal } from "../components/ui";
import { cn } from "../utils/cn";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-[#05080D] py-12 sm:py-14 lg:py-20" aria-label="Frequently asked questions">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 xl:px-8">
        <SectionHeading
          eyebrow="CLEAR ANSWERS"
          title="Frequently Asked Questions"
          accentWords={["Asked"]}
          subtitle="Straightforward answers about confidentiality, process and what to expect."
        />
        <div className="space-y-2.5 sm:space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-all duration-300",
                    isOpen
                      ? "border-[#D4AF37]/50 bg-gradient-to-b from-[#0D1A2B] to-[#080F18] shadow-[0_14px_40px_-20px_rgba(212,175,55,0.3)]"
                      : "border-white/8 bg-white/[0.02] hover:border-[#D4AF37]/30"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6"
                  >
                    <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <span
                        className={cn(
                          "shrink-0 font-display text-xs font-bold tracking-[0.16em] sm:text-sm",
                          isOpen ? "text-[#F5D77A]" : "text-[#D4AF37]/65"
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={cn("text-sm font-semibold leading-snug sm:text-[15px]", isOpen ? "text-white" : "text-white/85")}>
                        {f.q}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-9 sm:w-9",
                        isOpen
                          ? "rotate-45 border-[#D4AF37] bg-[#D4AF37] text-black"
                          : "border-[#D4AF37]/40 text-[#F5D77A]"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 sm:px-6 sm:pl-[56px]">
                          <div className="h-px w-full bg-gradient-to-r from-[#D4AF37]/40 to-transparent" />
                          <p className="pt-3 text-[13.5px] leading-relaxed text-[#A1A1AA] sm:text-sm">{f.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
