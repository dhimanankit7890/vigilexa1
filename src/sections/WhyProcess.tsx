import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { WHY_CHOOSE_US, PROCESS_STEPS } from "../data/content";
import { IMAGES } from "../data/site";
import { IconBadge } from "../components/icons";
import { SectionHeading, Reveal } from "../components/ui";

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative overflow-hidden bg-[#04070C] py-12 sm:py-14 lg:py-20" aria-label="Why choose us">
      <div className="absolute inset-0 opacity-[0.12]">
        <img src={IMAGES.ctaBg} alt="" aria-hidden loading="lazy" decoding="async" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04070C] via-[#04070C]/65 to-[#04070C]" />
      </div>
      <div className="gold-line absolute inset-x-0 top-0" />
      <div className="relative mx-auto  max-w-7xl px-4 sm:px-6 xl:px-8">
        <SectionHeading
          eyebrow="THE VIGILEXA STANDARD"
          title="Why Choose Us"
          accentWords={["Choose"]}
          subtitle="A disciplined, confidential and evidence-led approach — built for people who need facts they can act on."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {WHY_CHOOSE_US.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/18 bg-[#0A141F]/90 p-5 backdrop-blur transition-all duration-400 hover:-translate-y-1 hover:border-[#D4AF37]/55 hover:shadow-[0_20px_50px_-20px_rgba(212,175,55,0.35)] sm:p-6"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#D4AF37]/8 blur-2xl transition-all duration-400 group-hover:bg-[#D4AF37]/16" />
              <IconBadge name={f.icon} size="sm" />
              <h3 className="mt-4 font-display text-[17px] font-semibold leading-snug tracking-wide text-white">
                {f.title.toUpperCase()}
              </h3>
              <p className="mt-1 text-[13px] font-semibold text-[#F5D77A]">{f.text}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">{f.desc}</p>
              <div className="mt-4 h-[2px] w-10 bg-[#D4AF37]/50 transition-all duration-400 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-[#D4AF37] group-hover:to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 65%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 85, damping: 22 });

  return (
    <section className="relative bg-[#05080D] py-12 sm:py-14 lg:py-20" aria-label="Our investigation process">
      <div className="gold-line absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-8">
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="Our Investigation Process"
          accentWords={["Investigation"]}
          subtitle="A clear, confidential four-step journey — from first conversation to professional reporting."
        />

        <div ref={ref} className="relative">
          {/* desktop horizontal line */}
          <div className="absolute left-[12%] right-[12%] top-8 hidden h-[2px] rounded-full bg-white/8 lg:block" aria-hidden>
            <motion.div
              style={{ scaleX: lineScale }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#9C7C1E] via-[#D4AF37] to-[#F9E79A]"
            />
          </div>
          {/* mobile/tablet vertical line */}
          <div className="absolute bottom-6 left-[23px] top-6 w-[2px] rounded-full bg-white/8 lg:hidden" aria-hidden>
            <motion.div
              style={{ scaleY: lineScale }}
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#9C7C1E] via-[#D4AF37] to-[#F9E79A]"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-4 lg:gap-5">
            {PROCESS_STEPS.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-start gap-4 lg:block lg:text-center"
              >
                <div className="relative z-10 shrink-0 lg:mx-auto lg:w-fit">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#05080D] font-display text-sm font-bold tracking-widest text-[#F5D77A] shadow-[0_0_0_5px_rgba(212,175,55,0.08),0_8px_24px_-8px_rgba(212,175,55,0.45)] lg:h-16 lg:w-16 lg:text-base">
                    {s.step}
                  </div>
                </div>
                <div className="min-w-0 lg:mt-5">
                  <p className="text-[10px] font-bold tracking-[0.28em] text-[#D4AF37]">STEP {s.step}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold tracking-wide text-white">{s.title}</h3>
                  <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-[#F5D77A]/90">{s.text}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#A1A1AA]">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <Reveal className="mt-8 sm:mt-10 text-center">
          <p className="mx-auto max-w-2xl rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-5 py-3.5 text-[13px] leading-relaxed text-white/75">
            Every engagement begins with a confidential conversation. We only accept cases that can be handled lawfully
            and ethically — and we will tell you honestly if we cannot help.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
