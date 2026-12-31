import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Eye, FileCheck, HeartHandshake } from "lucide-react";
import { PageHero, SectionHeading, Reveal, Magnetic } from "../components/ui";
import { IMAGES, COMPANY } from "../data/site";
import { ABOUT_HIGHLIGHTS, WHY_CHOOSE_US } from "../data/content";
import { GoldIcon, IconBadge } from "../components/icons";
import CTA from "../sections/CTA";

const VALUES = [
  { icon: ShieldCheck, title: "Confidentiality First", text: "Your identity and case details remain private at every stage — from first call to final report." },
  { icon: Eye, title: "Truth & Accuracy", text: "We verify before we report. No speculation, no exaggeration — only carefully checked findings." },
  { icon: FileCheck, title: "Lawful & Responsible", text: "Every method we use respects applicable laws, privacy requirements and ethical boundaries." },
  { icon: HeartHandshake, title: "Client Partnership", text: "We listen first, scope honestly and keep you informed — treating your concern with care." },
];

export default function About() {
  useEffect(() => {
    document.title = "About Us | Vigilexa Intelligence — Because Truth Matters";
  }, []);

  return (
    <main>
      <PageHero
        eyebrow="ABOUT VIGILEXA INTELLIGENCE"
        title="Because Truth Matters"
        accentWords={["Truth"]}
        subtitle="A professional investigation & intelligence practice built on confidentiality, accuracy and responsible information gathering."
        image={IMAGES.aboutMain}
      />

      {/* story */}
      <section className="bg-[#05080D] py-12 sm:py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 xl:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="WHO WE ARE"
              title="People On Your Side. Facts In Your Hands."
              accentWords={["Facts"]}
            />
            <div className="space-y-3.5 text-sm leading-relaxed text-[#A1A1AA] md:text-[15px]">
              <Reveal>
                <p>
                  <span className="font-semibold text-white">Vigilexa Intelligence</span> provides professional
                  investigation and intelligence services with a focus on confidentiality, accuracy and responsible
                  information gathering. Our objective is to help individuals and organizations make confident, informed
                  decisions.
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <p>
                  From matrimonial verification and background checks to corporate due diligence, missing person
                  assistance, discreet field surveillance and cyber investigation support — every engagement is scoped to
                  your specific requirements and executed with discipline.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  We believe clear decisions require clear evidence. That is why our reporting is structured, honest and
                  supported by lawfully collected material — explained in plain language you can act on.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.14}>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Magnetic className="w-full sm:w-auto">
                  <Link
                    to="/contact"
                    className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-bold tracking-[0.14em] sm:w-auto sm:text-[13px]"
                  >
                    GET CONSULTATION <ArrowRight className="relative z-10 h-4 w-4" />
                  </Link>
                </Magnetic>
                <Magnetic className="w-full sm:w-auto">
                  <Link
                    to="/services"
                    className="btn-outline-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-bold tracking-[0.14em] sm:w-auto sm:text-[13px]"
                  >
                    OUR SERVICES
                  </Link>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          <motion.div
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            whileInView={{ clipPath: "inset(0 0 0 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/25"
          >
            <img
              src={IMAGES.evidence}
              alt="Detective desk with evidence documents and magnifying glass"
              loading="lazy"
              decoding="async"
              className="h-[290px] w-full object-cover sm:h-[380px] lg:h-[460px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05080D]/85 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 grid gap-2 sm:bottom-4 sm:left-4 sm:right-4 sm:grid-cols-2 sm:gap-2.5">
              {ABOUT_HIGHLIGHTS.slice(0, 2).map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-2.5 rounded-xl border border-[#D4AF37]/30 bg-black/80 px-3 py-2.5 backdrop-blur-md"
                >
                  <GoldIcon name={h.icon} className="h-4.5 w-4.5 shrink-0 text-[#F5D77A]" />
                  <span className="text-xs font-semibold leading-tight text-white">{h.title}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* values */}
      <section className="border-y border-[#D4AF37]/15 bg-[#04070C] py-12 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-8">
          <SectionHeading eyebrow="WHAT GUIDES US" title="Our Core Principles" accentWords={["Principles"]} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.55 }}
                className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 transition hover:border-[#D4AF37]/45 hover:bg-[#D4AF37]/5 sm:p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#F5D77A]">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-wide text-white">{v.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#A1A1AA]">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* highlights + why */}
      <section className="bg-[#05080D] py-12 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-8">
          <SectionHeading eyebrow="CAPABILITIES" title="How We Serve You" accentWords={["Serve"]} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {ABOUT_HIGHLIGHTS.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="card-sheen rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-b from-[#0C1726] to-[#060C14] p-5 text-center"
              >
                <div className="flex justify-center">
                  <IconBadge name={h.icon} size="sm" />
                </div>
                <h3 className="mt-3.5 text-[15px] font-semibold text-white">{h.title}</h3>
                <p className="mt-1 text-xs text-[#A1A1AA]">{h.desc}</p>
              </motion.div>
            ))}
          </div>
          <Reveal className="mt-8">
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-r from-[#D4AF37]/10 via-transparent to-[#D4AF37]/10 p-6 text-center sm:p-7">
              <p className="font-display text-base tracking-[0.12em] text-[#F5D77A] sm:text-lg md:text-xl">
                “{COMPANY.footerTagline}”
              </p>
              <p className="mt-2 text-[11px] tracking-[0.26em] text-white/50 sm:text-xs">
                {COMPANY.footerMission.toUpperCase()}
              </p>
            </div>
          </Reveal>
          <p className="mt-6 text-center text-[11px] tracking-[0.24em] text-white/40 sm:text-xs">
            TRUSTED FOR — {WHY_CHOOSE_US.map((w) => w.title.toUpperCase()).slice(0, 2).join(" · ")}
          </p>
        </div>
      </section>

      <CTA />
    </main>
  );
}
