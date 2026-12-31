import { motion } from "framer-motion";
import { TRUST_CARDS } from "../data/content";
import { IconBadge } from "../components/icons";

export default function Trust() {
  return (
    <section id="trust" className="relative bg-[#05080D] py-10 sm:py-12 lg:py-16" aria-label="Trust highlights">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-8">
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {TRUST_CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="card-sheen group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-b from-[#0C1726] to-[#060C14] p-5 text-center transition-all duration-400 hover:-translate-y-1 hover:border-[#D4AF37]/55 hover:shadow-[0_20px_50px_-20px_rgba(212,175,55,0.32)] sm:p-6"
            >
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
              <div className="flex justify-center transition-transform duration-400 group-hover:scale-105">
                <IconBadge name={card.icon} size="sm" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-[0.16em] text-white sm:text-xl">
                {card.title.toUpperCase()}
              </h3>
              <p className="mt-1.5 font-heading text-xs font-semibold text-[#F5D77A] sm:text-[13px]">“{card.text}”</p>
              <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-[#A1A1AA]">{card.desc}</p>
              <div className="mx-auto mt-4 h-px w-14 bg-[#D4AF37]/40 transition-all duration-400 group-hover:w-24 group-hover:bg-[#D4AF37]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
