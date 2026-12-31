import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { COMPANY, IMAGES, getWhatsAppLink } from "../data/site";
import { Magnetic, Reveal } from "../components/ui";

export default function CTA() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);

  return (
    <section ref={ref} className="cine-grain relative overflow-hidden py-14 sm:py-16 lg:py-20" aria-label="Confidential consultation">
      <motion.div style={{ y: bgY }} className="absolute inset-[-12%_0]">
        <img src={IMAGES.ctaBg} alt="City skyline at night" loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-[#05080D]/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#05080D] via-transparent to-[#05080D]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/65 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/65 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-60 w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 xl:px-8">
        <Reveal>
          <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#F5D77A] sm:text-[11px] sm:tracking-[0.34em]">
            CONFIDENTIAL · DISCREET · PROFESSIONAL
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="h-section mt-3 font-display font-semibold tracking-wide text-white">
            Need Answers? <span className="text-metallic">We Are Here to Help.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/72 md:text-[15px]">
            Discuss your concerns with our team through a confidential consultation.
          </p>
          <a
            href={COMPANY.phoneHref}
            className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-black/55 px-5 py-2.5 font-display text-lg font-semibold tracking-[0.1em] text-[#F5D77A] backdrop-blur transition hover:border-[#F5D77A] hover:bg-[#D4AF37]/10 sm:px-7 sm:py-3 sm:text-xl md:text-2xl"
          >
            <Phone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" /> {COMPANY.phoneDisplay}
          </a>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5">
            <Magnetic className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold tracking-[0.14em] sm:w-auto sm:text-[13px]"
              >
                CONTACT US NOW <ArrowRight className="relative z-10 h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/60 bg-[#25D366]/14 px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-white backdrop-blur transition hover:bg-[#25D366]/25 sm:w-auto sm:text-[13px]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" /> CHAT ON WHATSAPP
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
