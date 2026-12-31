import { useEffect } from "react";
import { PageHero, Reveal } from "../components/ui";
import { COMPANY, IMAGES, getWhatsAppLink } from "../data/site";
import ContactForm from "../components/ContactForm";
import { Phone, MessageCircle, ShieldCheck, Clock, MapPin, Lock } from "lucide-react";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us | Vigilexa Intelligence — Confidential Consultation";
  }, []);

  return (
    <main>
      <PageHero
        eyebrow="CONFIDENTIAL ENQUIRY"
        title="Contact Us"
        accentWords={["Contact"]}
        subtitle="Reach out through your preferred channel. Every enquiry is handled with strict confidentiality."
        image={IMAGES.hero}
      />

      <section className="bg-[#05080D] py-10 sm:py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 xl:px-8">
          {/* info column */}
          <div className="min-w-0 space-y-4">
            <Reveal>
              <div className="rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#0C1726] to-[#060C14] p-5 sm:p-6">
                <p className="text-[11px] font-bold tracking-[0.28em] text-[#D4AF37]">DIRECT & PRIVATE</p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-wide text-white">Talk to Our Team</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  For urgent or sensitive matters, a direct call or WhatsApp message is the fastest way to reach us.
                </p>
                <a
                  href={COMPANY.phoneHref}
                  className="mt-4 flex min-w-0 items-center gap-3.5 rounded-xl border border-[#D4AF37]/30 bg-black/40 p-3.5 transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/8"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#F5D77A] to-[#A8842A] text-black">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-[0.22em] text-white/50">CALL US NOW</span>
                    <span className="block truncate font-display text-lg font-semibold tracking-wider text-[#F5D77A] sm:text-xl">
                      {COMPANY.phoneDisplay}
                    </span>
                  </span>
                </a>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex min-w-0 items-center gap-3.5 rounded-xl border border-[#25D366]/30 bg-black/40 p-3.5 transition hover:border-[#25D366] hover:bg-[#25D366]/10"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-[0.22em] text-white/50">WHATSAPP</span>
                    <span className="block text-[15px] font-semibold text-white">Chat Confidentially →</span>
                  </span>
                </a>
              </div>
            </Reveal>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <Reveal delay={0.06}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.02] p-4 sm:p-5">
                  <Clock className="h-5 w-5 text-[#D4AF37]" />
                  <p className="mt-2 text-sm font-semibold text-white">Prompt Response</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    Enquiries are reviewed promptly. For time-sensitive cases, call directly.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.02] p-4 sm:p-5">
                  <MapPin className="h-5 w-5 text-[#D4AF37]" />
                  <p className="mt-2 text-sm font-semibold text-white">{COMPANY.coverage}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                    Local coordination with international liaison where required.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.14}>
              <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/5 p-5">
                <p className="flex items-center gap-2 font-display text-sm font-semibold tracking-[0.18em] text-[#F5D77A]">
                  <Lock className="h-4 w-4 shrink-0" /> YOUR PRIVACY, PROTECTED
                </p>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                  <li className="flex gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" /> Share only a brief overview in the form — no ID documents or passwords.
                  </li>
                  <li className="flex gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" /> We never request sensitive third-party private data via the public form.
                  </li>
                  <li className="flex gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" /> Secure next steps will be guided personally after first contact.
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
