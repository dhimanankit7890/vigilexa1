import { useEffect } from "react";
import Hero from "../sections/Hero";
import Trust from "../sections/Trust";
import AboutPreview from "../sections/AboutPreview";
import ServicesGrid from "../sections/ServicesGrid";
import { WhyChooseUs, Process } from "../sections/WhyProcess";
import CTA from "../sections/CTA";
import FAQ from "../sections/FAQ";
import ContactForm from "../components/ContactForm";
import EvidenceStrip from "../components/EvidenceStrip";
import { COMPANY, getWhatsAppLink } from "../data/site";
import { MARQUEE_ITEMS } from "../data/content";
import { Reveal, SectionHeading } from "../components/ui";
import { Phone, MessageCircle, ShieldCheck, Clock, MapPin } from "lucide-react";

export default function Home() {
  useEffect(() => {
    document.title = "Vigilexa Intelligence | Professional Investigation & Intelligence Services";
  }, []);

  return (
    <main>
      <Hero />
      <Trust />
      <AboutPreview />
      <ServicesGrid />
      <WhyChooseUs />

      {/* marquee divider */}
      <div className="relative overflow-hidden border-y border-[#D4AF37]/20 bg-[#070D16] py-3" aria-hidden>
        <div className="animate-marquee flex w-max items-center gap-7 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((m, i) => (
            <span
              key={i}
              className="flex items-center gap-7 font-display text-xs font-medium tracking-[0.26em] text-[#D4AF37]/80 sm:text-sm"
            >
              {m.toUpperCase()} <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]/60" />
            </span>
          ))}
        </div>
      </div>

      <Process />
      <EvidenceStrip />
      <CTA />
      <FAQ />

      {/* Contact preview */}
      <section className="relative bg-gradient-to-b from-[#05080D] to-[#030509] py-12 sm:py-14 lg:py-20" aria-label="Contact preview">
        <div className="gold-line absolute inset-x-0 top-0" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 xl:px-8">
          <div className="min-w-0">
            <SectionHeading
              align="left"
              eyebrow="GET IN TOUCH"
              title="Start With a Confidential Conversation"
              accentWords={["Confidential"]}
              subtitle="Tell us briefly what you need. We respond discreetly through your preferred channel."
            />
            <div className="space-y-3.5">
              <Reveal delay={0.08}>
                <a
                  href={COMPANY.phoneHref}
                  className="group flex min-w-0 items-center gap-3.5 rounded-2xl border border-[#D4AF37]/25 bg-white/[0.02] p-4 transition hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/6 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#F5D77A] to-[#A8842A] text-black">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-[0.24em] text-white/50">CALL DIRECTLY</span>
                    <span className="block font-display text-lg font-semibold tracking-wider text-white group-hover:text-[#F5D77A]">
                      {COMPANY.phoneDisplay}
                    </span>
                  </span>
                </a>
              </Reveal>
              <Reveal delay={0.12}>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-w-0 items-center gap-3.5 rounded-2xl border border-[#25D366]/25 bg-white/[0.02] p-4 transition hover:border-[#25D366]/60 hover:bg-[#25D366]/8 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-[0.24em] text-white/50">
                      WHATSAPP — FASTEST RESPONSE
                    </span>
                    <span className="block font-display text-lg font-semibold tracking-wider text-white">
                      Chat Confidentially
                    </span>
                  </span>
                </a>
              </Reveal>
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Reveal delay={0.16}>
                  <div className="h-full rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                    <Clock className="h-5 w-5 text-[#D4AF37]" />
                    <p className="mt-2 text-sm font-semibold text-white">Responsive Team</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                      Enquiries reviewed promptly & handled with priority discretion.
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={0.2}>
                  <div className="h-full rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                    <MapPin className="h-5 w-5 text-[#D4AF37]" />
                    <p className="mt-2 text-sm font-semibold text-white">{COMPANY.coverage}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                      Coordinated support across cities & international liaison.
                    </p>
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.24}>
                <p className="flex items-start gap-2 rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 p-3.5 text-xs leading-relaxed text-[#F5D77A]/90">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  Please do not share identity documents, passwords or private third-party information in the public
                  form. We will guide you on secure next steps.
                </p>
              </Reveal>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
