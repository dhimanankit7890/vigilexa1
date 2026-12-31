import { Link } from "react-router-dom";
import { Phone, MessageCircle, ShieldCheck, ArrowRight, FileText } from "lucide-react";
import { COMPANY, getWhatsAppLink } from "../data/site";
import { SERVICES } from "../data/services";
import { LogoLockup } from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-black">
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[600px] -translate-x-1/2 rounded-full bg-[#D4AF37]/8 blur-[95px]" />

      {/* tagline band */}
      <div className="relative border-b border-[#D4AF37]/12">
        <div className="mx-auto max-w-7xl px-4 py-7 text-center sm:px-6 sm:py-8 xl:px-8">
          <p className="font-display text-base font-medium tracking-[0.12em] text-[#F5D77A] sm:text-lg md:text-2xl">
            “{COMPANY.footerTagline}”
          </p>
          <p className="mt-1.5 text-[11px] font-semibold tracking-[0.26em] text-white/50 md:text-xs">
            {COMPANY.footerMission.toUpperCase()}
          </p>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1fr_1fr] xl:px-8">
        {/* brand */}
        <div className="min-w-0">
          <LogoLockup showTagline />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
            {COMPANY.description} Our objective is to help individuals and organizations make confident, informed
            decisions.
          </p>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-3.5 py-2.5 text-xs text-[#F5D77A]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>100% Confidential · Lawful Methods · Evidence-Based Reporting</span>
          </div>
        </div>

        {/* quick links */}
        <nav aria-label="Footer quick links" className="min-w-0">
          <h3 className="font-display text-sm font-semibold tracking-[0.24em] text-white">QUICK LINKS</h3>
          <div className="mt-2 h-px w-10 bg-[#D4AF37]" />
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "Our Services", href: "/services" },
              { label: "Why Choose Us", href: "/#why-choose-us" },
              { label: "Contact Us", href: "/contact" },
            ].map((l) => (
              <li key={l.label}>
                <Link to={l.href} className="group flex items-center gap-2 text-[#A1A1AA] transition hover:text-[#F5D77A]">
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D4AF37] transition-transform group-hover:translate-x-1" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* services */}
        <nav aria-label="Footer services" className="min-w-0">
          <h3 className="font-display text-sm font-semibold tracking-[0.24em] text-white">INVESTIGATION SERVICES</h3>
          <div className="mt-2 h-px w-10 bg-[#D4AF37]" />
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group flex items-center gap-2 text-[#A1A1AA] transition hover:text-[#F5D77A]"
                >
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D4AF37] transition-transform group-hover:translate-x-1" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* contact */}
        <div className="min-w-0">
          <h3 className="font-display text-sm font-semibold tracking-[0.24em] text-white">CONFIDENTIAL CONTACT</h3>
          <div className="mt-2 h-px w-10 bg-[#D4AF37]" />
          <div className="mt-4 space-y-2.5">
            <a
              href={COMPANY.phoneHref}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#D4AF37]/20 bg-white/[0.03] p-3 transition hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/8"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#F5D77A] to-[#A8842A] text-black">
                <Phone className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-white/50">CALL US NOW</span>
                <span className="block truncate text-sm font-bold text-white">{COMPANY.phoneDisplay}</span>
              </span>
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="flex min-w-0 items-center gap-3 rounded-xl border border-[#25D366]/25 bg-white/[0.03] p-3 transition hover:border-[#25D366]/60 hover:bg-[#25D366]/10"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-white/50">WHATSAPP</span>
                <span className="block text-sm font-bold text-white">Chat Confidentially</span>
              </span>
            </a>
            <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#F5D77A]">
                <FileText className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-white/50">ENQUIRIES</span>
                <span className="block text-sm font-semibold text-[#A1A1AA]">{COMPANY.emailPlaceholder}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-[#D4AF37]/12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 pb-20 text-center text-xs text-white/45 sm:px-6 md:flex-row md:pb-5 md:text-left xl:px-8">
          <p>© {year} {COMPANY.name}. All rights reserved. {COMPANY.tagline}.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/privacy-policy" className="transition hover:text-[#F5D77A]">
              Privacy Policy
            </Link>
            <span className="h-3 w-px bg-white/15" />
            <Link to="/terms-and-conditions" className="transition hover:text-[#F5D77A]">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
