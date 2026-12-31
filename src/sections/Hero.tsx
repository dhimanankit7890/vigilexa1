import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ShieldCheck, ChevronDown } from "lucide-react";
import { IMAGES, COMPANY } from "../data/site";
import { Magnetic } from "../components/ui";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.1]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="cine-grain vignette relative flex min-h-[82svh] items-center overflow-hidden sm:min-h-[88svh] xl:min-h-[min(100svh,880px)]"
      aria-label="Introduction"
    >
      {/* Background image */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <motion.img
          src={IMAGES.hero}
          alt={IMAGES.heroAlt}
          initial={reduce ? { opacity: 1 } : { scale: 1.08, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#05080D]/95 via-[#05080D]/76 to-[#05080D]/35" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#05080D]/72 via-transparent to-[#05080D]" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[110px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-[#D4AF37]/6 blur-[100px]" />

      {/* Vertical gold frame lines — desktop only */}
      <div className="pointer-events-none absolute bottom-0 left-8 top-28 hidden w-px bg-gradient-to-b from-[#D4AF37]/50 via-[#D4AF37]/12 to-transparent xl:block" />
      <div className="pointer-events-none absolute bottom-0 right-8 top-28 hidden w-px bg-gradient-to-b from-[#D4AF37]/50 via-[#D4AF37]/12 to-transparent xl:block" />

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32 xl:px-8 xl:pb-24 xl:pt-36"
      >
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.div variants={item} className="flex items-center gap-2.5 sm:gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-black/50 backdrop-blur sm:h-9 sm:w-9">
              <ShieldCheck className="h-4 w-4 text-[#F5D77A]" />
            </span>
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#F5D77A] sm:text-[11px] sm:tracking-[0.3em] md:text-xs">
              {COMPANY.taglineSmall}
            </span>
          </motion.div>

          <motion.h1 variants={item} className="h-hero mt-4 break-words font-display font-semibold tracking-wide text-white sm:mt-5">
            Professional <span className="text-metallic">Investigation</span>
            <br className="hidden sm:inline" />{" "}
            <span className="text-white/95">& Intelligence Services</span>
          </motion.h1>

          <motion.p variants={item} className="mt-4 font-heading text-[15px] font-semibold tracking-wide text-[#F5D77A] sm:text-lg md:text-xl">
            Get Real Answers. Make Confident Decisions.
          </motion.p>

          <motion.p variants={item} className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/72 md:text-[15px]">
            Professional and confidential investigation solutions designed to help individuals and businesses make
            informed decisions.
          </motion.p>

          <motion.div variants={item} className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Magnetic className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold tracking-[0.12em] sm:w-auto sm:px-7 sm:text-[13px]"
              >
                GET CONFIDENTIAL CONSULTATION <ArrowRight className="relative z-10 h-4 w-4 shrink-0" />
              </Link>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <Link
                to="/services"
                className="btn-outline-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold tracking-[0.12em] sm:w-auto sm:px-7 sm:text-[13px]"
              >
                EXPLORE OUR SERVICES
              </Link>
            </Magnetic>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[10.5px] font-medium tracking-[0.2em] text-white/55 sm:mt-8 sm:gap-x-8 sm:text-[11px]"
          >
            <span className="flex items-center gap-2">
              <span className="h-1 w-6 bg-[#D4AF37] sm:w-8" /> CONFIDENTIAL
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-6 bg-[#D4AF37] sm:w-8" /> RELIABLE
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-6 bg-[#D4AF37] sm:w-8" /> RESULTS DRIVEN
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator — hidden on mobile and short viewports so it never overlaps text */}
      <motion.a
        href="#trust"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-white/50 transition hover:text-[#F5D77A] sm:flex [@media(max-height:700px)]:hidden"
        aria-label="Scroll down"
      >
        <span className="text-[9.5px] font-semibold tracking-[0.3em]">SCROLL</span>
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-[#D4AF37]/40 p-1.5">
          <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-[#F5D77A]" />
        </span>
        <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#D4AF37]" />
      </motion.a>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-20 bg-gradient-to-t from-[#05080D] to-transparent" />
    </section>
  );
}
