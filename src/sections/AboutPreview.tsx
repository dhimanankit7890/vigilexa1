import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { IMAGES } from "../data/site";
import { ABOUT_HIGHLIGHTS } from "../data/content";
import { GoldIcon } from "../components/icons";
import { SplitHeading, Reveal, Magnetic } from "../components/ui";

export default function AboutPreview() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-[#05080D] via-[#080F19] to-[#05080D] py-12 sm:py-14 lg:py-20"
      aria-label="About Vigilexa Intelligence"
    >
      <div className="pointer-events-none absolute right-0 top-16 h-72 w-72 rounded-full bg-[#D4AF37]/6 blur-[110px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 xl:px-8">
        {/* Image side */}
        <div className="relative lg:pb-5 lg:pr-4">
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/25"
          >
            <motion.img
              style={{ y: imgY }}
              src={IMAGES.aboutMain}
              alt="Investigator analysing evidence with a magnifying glass"
              loading="lazy"
              decoding="async"
              className="h-[280px] w-full scale-110 object-cover sm:h-[360px] lg:h-[440px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05080D]/85 via-transparent to-[#05080D]/20" />
            <div className="absolute left-3.5 top-3.5 h-8 w-8 border-l-2 border-t-2 border-[#D4AF37]" />
            <div className="absolute bottom-3.5 right-3.5 h-8 w-8 border-b-2 border-r-2 border-[#D4AF37]" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/25 bg-black/65 px-3.5 py-2.5 backdrop-blur-md sm:px-4 sm:py-3">
              <div className="min-w-0">
                <p className="font-display text-xs font-semibold tracking-[0.18em] text-[#F5D77A] sm:text-sm">
                  BECAUSE TRUTH MATTERS
                </p>
                <p className="mt-0.5 text-[11px] text-white/65 sm:text-xs">Evidence for clear decisions</p>
              </div>
              <BadgeCheck className="h-7 w-7 shrink-0 text-[#D4AF37]" />
            </div>
          </motion.div>

          {/* Secondary inset image — desktop only so mobile/tablet stay clean */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="absolute bottom-0 right-0 hidden w-44 overflow-hidden rounded-xl border border-[#D4AF37]/40 shadow-2xl xl:block"
          >
            <img
              src={IMAGES.aboutSecondary}
              alt="Detective in trench coat at night"
              loading="lazy"
              decoding="async"
              className="h-28 w-full object-cover"
            />
            <div className="bg-[#05080D]/95 px-2.5 py-1.5 text-center text-[9.5px] font-semibold tracking-[0.2em] text-[#F5D77A]">
              FIELD · DESK · CYBER
            </div>
          </motion.div>
        </div>

        {/* Text side */}
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#D4AF37]" />
              <span className="text-[11px] font-semibold tracking-[0.3em] text-[#D4AF37]">ABOUT US</span>
            </div>
          </Reveal>
          <SplitHeading
            text="Because Truth Matters"
            accentWords={["Truth"]}
            className="h-section mt-3 font-display font-semibold tracking-wide text-white"
          />
          <Reveal delay={0.12}>
            <p className="mt-3.5 text-sm leading-relaxed text-[#A1A1AA] md:text-[15px]">
              Vigilexa Intelligence provides professional investigation and intelligence services with a focus on
              confidentiality, accuracy and responsible information gathering. Our objective is to help individuals and
              organizations make confident, informed decisions.
            </p>
          </Reveal>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 transition hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/8 text-[#F5D77A] transition group-hover:bg-[#D4AF37]/15">
                  <GoldIcon name={h.icon} className="h-4.5 w-4.5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-white">{h.title}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-[#A1A1AA]">{h.desc}</span>
                </span>
              </motion.div>
            ))}
          </div>
          <Reveal delay={0.16}>
            <div className="mt-6">
              <Magnetic className="w-full sm:w-auto">
                <Link
                  to="/about"
                  className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-bold tracking-[0.16em] sm:w-auto sm:text-[13px]"
                >
                  LEARN MORE <ArrowRight className="relative z-10 h-4 w-4" />
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
