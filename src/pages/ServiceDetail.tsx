import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardList, Phone, MessageCircle } from "lucide-react";
import { getServiceBySlug, SERVICES } from "../data/services";
import { COMPANY, getWhatsAppLink } from "../data/site";
import { PageHero, Reveal, Magnetic } from "../components/ui";
import { GoldIcon } from "../components/icons";
import ServiceCard from "../components/ServiceCard";
import FAQ from "../sections/FAQ";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = slug ? getServiceBySlug(slug) : undefined;

  useEffect(() => {
    if (service) document.title = `${service.title} | Vigilexa Intelligence`;
  }, [service]);

  if (!service) return <Navigate to="/404" replace />;

  const idx = SERVICES.findIndex((s) => s.slug === service.slug);
  const prev = SERVICES[(idx - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(idx + 1) % SERVICES.length];
  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <main>
      <PageHero
        eyebrow={`SERVICE ${service.number} / 06 — ${service.tagline.toUpperCase()}`}
        title={service.title}
        accentWords={[service.shortTitle]}
        subtitle={service.description}
        image={service.image}
      />

      <section className="bg-[#05080D] py-10 sm:py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10 xl:px-8">
          {/* main */}
          <div className="min-w-0">
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/25">
                <div className="relative h-52 overflow-hidden sm:h-72 lg:h-[360px]">
                  <motion.img
                    initial={{ scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    src={service.image}
                    alt={service.imageAlt}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05080D]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-black/70 text-[#F5D77A] backdrop-blur sm:h-11 sm:w-11">
                      <GoldIcon name={service.icon} className="h-5 w-5" />
                    </span>
                    <span className="truncate rounded-full border border-[#D4AF37]/40 bg-black/65 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.22em] text-[#F5D77A] backdrop-blur sm:text-[11px]">
                      {service.tagline.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mt-7 font-display text-2xl font-semibold tracking-wide text-white md:text-3xl">
                Overview
              </h2>
              <div className="mt-2 h-px w-14 bg-[#D4AF37]" />
            </Reveal>
            {service.longDescription.map((p, i) => (
              <Reveal key={i} delay={0.06 * i}>
                <p className="mt-3.5 text-sm leading-relaxed text-[#A1A1AA] md:text-[15px]">{p}</p>
              </Reveal>
            ))}

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#0C1726] to-[#060C14] p-5">
                  <h3 className="flex items-center gap-2 font-display text-lg font-semibold tracking-[0.12em] text-white">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D4AF37]" /> WHAT'S INCLUDED
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-white/82">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#D4AF37]" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <h3 className="flex items-center gap-2 font-display text-lg font-semibold tracking-[0.12em] text-white">
                    <ClipboardList className="h-5 w-5 shrink-0 text-[#D4AF37]" /> YOU RECEIVE
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-sm text-[#A1A1AA]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full border border-[#D4AF37]" /> {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 p-3.5 text-xs leading-relaxed text-[#F5D77A]/90">
                    All findings are documented professionally and shared only through secure, pre-agreed channels.
                  </div>
                </div>
              </Reveal>
            </div>

            {/* prev / next */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link
                to={`/services/${prev.slug}`}
                className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 p-3.5 transition hover:border-[#D4AF37]/50 sm:p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#F5D77A] transition group-hover:bg-[#D4AF37] group-hover:text-black">
                  <ArrowLeft className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] tracking-[0.24em] text-white/45">PREVIOUS</span>
                  <span className="block truncate text-sm font-semibold text-white">{prev.title}</span>
                </span>
              </Link>
              <Link
                to={`/services/${next.slug}`}
                className="group flex min-w-0 items-center justify-end gap-3 rounded-2xl border border-white/10 p-3.5 text-right transition hover:border-[#D4AF37]/50 sm:p-4"
              >
                <span className="min-w-0">
                  <span className="block text-[10px] tracking-[0.24em] text-white/45">NEXT</span>
                  <span className="block truncate text-sm font-semibold text-white">{next.title}</span>
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#F5D77A] transition group-hover:bg-[#D4AF37] group-hover:text-black">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>

          {/* sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#0E1C2E] to-[#070E17]">
                <div className="bg-gradient-to-r from-[#D4AF37] to-[#F5D77A] px-5 py-3.5">
                  <p className="font-display text-sm font-bold tracking-[0.2em] text-black">CONFIDENTIAL CONSULTATION</p>
                </div>
                <div className="space-y-2.5 p-5">
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    Discuss your <span className="text-white">{service.title.toLowerCase()}</span> concern privately with
                    our team.
                  </p>
                  <Magnetic className="block w-full">
                    <Link
                      to="/contact"
                      className="btn-gold flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold tracking-[0.14em] sm:text-[13px]"
                    >
                      REQUEST CONSULTATION <ArrowRight className="relative z-10 h-4 w-4" />
                    </Link>
                  </Magnetic>
                  <a
                    href={COMPANY.phoneHref}
                    className="btn-outline-gold flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold tracking-[0.14em] sm:text-[13px]"
                  >
                    <Phone className="h-4 w-4" /> {COMPANY.phoneDisplay}
                  </a>
                  <a
                    href={getWhatsAppLink(
                      `Hello Vigilexa Intelligence, I would like a confidential consultation regarding ${service.title}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/10 px-5 py-3 text-xs font-bold tracking-[0.14em] text-white transition hover:bg-[#25D366]/20 sm:text-[13px]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" /> WHATSAPP US
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <p className="font-display text-sm font-semibold tracking-[0.22em] text-white">ALL SERVICES</p>
                <div className="mt-3.5 space-y-1.5">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm transition ${
                        s.slug === service.slug
                          ? "border border-[#D4AF37]/60 bg-[#D4AF37]/12 font-semibold text-[#F5D77A]"
                          : "border border-transparent bg-white/[0.02] text-white/70 hover:border-[#D4AF37]/30 hover:text-white"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="shrink-0 font-display text-[11px] tracking-widest text-[#D4AF37]">
                          {s.number}
                        </span>
                        <span className="truncate">{s.title}</span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* related */}
      <section className="border-t border-[#D4AF37]/12 bg-[#04070C] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.3em] text-[#D4AF37]">CONTINUE EXPLORING</p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-wide text-white md:text-3xl">
                Related Services
              </h2>
            </div>
            <Link
              to="/services"
              className="btn-outline-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-[0.16em]"
            >
              ALL SERVICES <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <FAQ />
    </main>
  );
}
