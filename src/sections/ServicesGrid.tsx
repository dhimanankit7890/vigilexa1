import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "../data/services";
import ServiceCard from "../components/ServiceCard";
import { SectionHeading, Reveal } from "../components/ui";

export default function ServicesGrid({ limit = 6, showHeader = true }: { limit?: number; showHeader?: boolean }) {
  const list = SERVICES.slice(0, limit);
  return (
    <section className="relative bg-[#05080D] py-12 sm:py-14 lg:py-20" aria-label="Our investigation services">
      <div className="gold-line absolute inset-x-0 top-0" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#D4AF37]/6 blur-[110px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 xl:px-8">
        {showHeader && (
          <SectionHeading
            eyebrow="WHAT WE INVESTIGATE"
            title="Our Investigation Services"
            accentWords={["Investigation"]}
            subtitle="A Complete Range of Investigation Solutions — conducted lawfully, discreetly and with evidence-based reporting."
          />
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
        {limit < SERVICES.length && (
          <Reveal className="mt-8 text-center">
            <Link
              to="/services"
              className="btn-outline-gold inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold tracking-[0.16em] sm:text-[13px]"
            >
              VIEW ALL SERVICES <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
