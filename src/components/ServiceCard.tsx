import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Service } from "../data/services";
import { GoldIcon } from "./icons";

export default function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="card-sheen group relative flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-b from-[#0E1B2B] to-[#070E17] transition-all duration-400 hover:-translate-y-1.5 hover:border-[#D4AF37]/60 hover:shadow-[0_22px_55px_-20px_rgba(212,175,55,0.32)]"
    >
      <div className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#9C7C1E] via-[#F5D77A] to-[#9C7C1E] transition-transform duration-400 group-hover:scale-x-100" />

      <div className="relative h-44 overflow-hidden sm:h-48 lg:h-52">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070E17] via-[#070E17]/25 to-transparent" />
        <div className="absolute inset-0 bg-[#05080D]/15 transition group-hover:bg-transparent" />
        <span className="absolute right-3.5 top-3.5 rounded-full border border-[#D4AF37]/40 bg-black/55 px-2.5 py-0.5 font-display text-[11px] font-semibold tracking-[0.22em] text-[#F5D77A] backdrop-blur-md">
          {service.number}
        </span>
        <div className="absolute bottom-0 left-4 translate-y-1/2 sm:left-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#05080D] text-[#F5D77A] shadow-[0_8px_24px_-8px_rgba(212,175,55,0.55)] transition-transform duration-400 group-hover:scale-105 group-hover:rotate-[6deg]">
            <GoldIcon name={service.icon} className="h-5 w-5" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 pt-9 sm:p-5 sm:pt-10">
        <p className="text-[10px] font-semibold tracking-[0.24em] text-[#D4AF37]">{service.tagline.toUpperCase()}</p>
        <h3 className="h-card mt-1.5 font-display font-semibold tracking-wide text-white transition-colors group-hover:text-[#F5D77A]">
          {service.title}
        </h3>
        <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[#A1A1AA] sm:text-sm">{service.description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3.5">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-2 text-[11.5px] font-bold tracking-[0.2em] text-[#F5D77A]"
            aria-label={`Learn more about ${service.title}`}
          >
            LEARN MORE
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF37]/40 transition-all duration-300 group-hover:bg-[#D4AF37] group-hover:text-black">
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>
          <span className="font-display text-[11px] tracking-[0.2em] text-white/25">VIGILEXA</span>
        </div>
      </div>
    </motion.article>
  );
}
