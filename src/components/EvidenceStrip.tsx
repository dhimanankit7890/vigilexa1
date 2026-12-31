import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import { Reveal } from "./ui";

const SHOTS = [
  {
    src: "https://images.pexels.com/photos/8388225/pexels-photo-8388225.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Investigator in trench coat holding a flashlight at night",
    label: "FIELD OPERATIONS",
  },
  {
    src: "https://images.pexels.com/photos/7319074/pexels-photo-7319074.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Detective desk with evidence documents and magnifying glass",
    label: "EVIDENCE DESK",
  },
  {
    src: "https://images.pexels.com/photos/30546988/pexels-photo-30546988.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "CCTV camera overlooking a busy street with traffic",
    label: "SURVEILLANCE",
  },
  {
    src: "https://images.pexels.com/photos/5380607/pexels-photo-5380607.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Analysts working on computers in a dark operations room",
    label: "CYBER DESK",
  },
  {
    src: "https://images.pexels.com/photos/12291871/pexels-photo-12291871.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Lone silhouette walking in a dark urban setting at night",
    label: "DISCREET TRACE",
  },
  {
    src: "https://images.pexels.com/photos/7433919/pexels-photo-7433919.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Professionals reviewing documents in a business meeting",
    label: "DUE DILIGENCE",
  },
];

export default function EvidenceStrip() {
  return (
    <section
      className="relative overflow-hidden border-y border-[#D4AF37]/15 bg-[#04070C] py-10 sm:py-12"
      aria-label="Investigation disciplines"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-8">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D4AF37]">FIELD · DESK · CYBER</p>
              <h2 className="mt-1.5 font-display text-xl font-semibold tracking-[0.12em] text-white md:text-2xl">
                DISCIPLINES IN FOCUS
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#A1A1AA]">
              A glimpse of the environments we work in — every frame handled with the same discretion we bring to your case.
            </p>
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.08}>
        <Swiper
          modules={[Autoplay, FreeMode]}
          loop
          freeMode
          speed={1200}
          autoplay={{ delay: 2600, disableOnInteraction: false, pauseOnMouseEnter: true }}
          spaceBetween={14}
          slidesPerView={1.2}
          breakpoints={{
            480: { slidesPerView: 1.75, spaceBetween: 16 },
            768: { slidesPerView: 2.5, spaceBetween: 16 },
            1024: { slidesPerView: 3.3, spaceBetween: 18 },
            1440: { slidesPerView: 4.1, spaceBetween: 18 },
          }}
          className="px-4! sm:px-6! xl:px-8!"
          aria-label="Investigation disciplines carousel"
        >
          {SHOTS.map((s) => (
            <SwiperSlide key={s.label}>
              <div className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20">
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-52"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between">
                  <span className="font-display text-xs font-semibold tracking-[0.24em] text-[#F5D77A]">{s.label}</span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
                </div>
                <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#9C7C1E] via-[#F5D77A] to-[#9C7C1E] transition-transform duration-400 group-hover:scale-x-100" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </section>
  );
}
