import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUp, ChevronRight, MessageCircle, Phone } from "lucide-react";
import { cn } from "../utils/cn";
import { COMPANY, getWhatsAppLink } from "../data/site";

/* ---------------- Scroll to top on route change ---------------- */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    return undefined;
  }, [pathname, hash]);
  return null;
}

/* ---------------- Scroll reveal wrapper ---------------- */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-40px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Split heading reveal ---------------- */
export function SplitHeading({
  text,
  className,
  as: Tag = "h2",
  accentWords = [],
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  accentWords?: string[];
}) {
  const words = text.split(" ");
  const reduce = useReducedMotion();
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
      className={className}
    >
      {words.map((w, i) => {
        const accent = accentWords.includes(w.replace(/[^A-Za-z]/g, ""));
        return (
          <span key={i} className="inline-block overflow-hidden pb-0.5 align-bottom">
            <motion.span
              variants={{
                hidden: reduce ? { opacity: 0 } : { opacity: 0, y: "105%" },
                show: { opacity: 1, y: "0%" },
              }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn("mr-[0.25em] inline-block", accent && "text-metallic")}
            >
              {w}
            </motion.span>
          </span>
        );
      })}
    </MotionTag>
  );
}

/* ---------------- Section heading block ---------------- */
export function SectionHeading({
  eyebrow,
  title,
  accentWords = [],
  subtitle,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  accentWords?: string[];
  subtitle?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <div className={cn("mb-8 md:mb-10", align === "center" ? "text-center" : "text-left")}>
      <Reveal>
        <div className={cn("flex items-center gap-3", align === "center" && "justify-center")}>
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#D4AF37] sm:w-10" />
          <span className="text-[11px] font-semibold tracking-[0.28em] text-[#D4AF37] sm:tracking-[0.32em] md:text-xs">
            {eyebrow}
          </span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#D4AF37] sm:w-10" />
        </div>
      </Reveal>
      <SplitHeading
        text={title}
        accentWords={accentWords}
        className={cn(
          "h-section mt-3 font-display font-semibold tracking-wide",
          dark ? "text-[#0B1520]" : "text-white"
        )}
      />
      {subtitle && (
        <Reveal delay={0.14}>
          <p
            className={cn(
              "mx-auto mt-3 max-w-2xl text-sm leading-relaxed md:text-[15px]",
              dark ? "text-slate-600" : "text-[#A1A1AA]",
              align === "left" && "mx-0"
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------------- Magnetic button (desktop only) ---------------- */
export function Magnetic({ children, strength = 0.22, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    if (reduce || window.innerWidth < 1280) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) * strength,
      y: (e.clientY - rect.top - rect.height / 2) * strength,
    });
  };
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 180, damping: 14 }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Scroll progress ---------------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-[#9C7C1E] via-[#D4AF37] to-[#F9E79A]"
      style={{ scaleX }}
      aria-hidden
    />
  );
}

/* ---------------- Back to top ---------------- */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.85 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-[76px] right-4 z-[80] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/55 bg-[#05080D]/92 text-[#F5D77A] shadow-[0_8px_22px_-6px_rgba(212,175,55,0.45)] backdrop-blur-md transition hover:bg-[#D4AF37] hover:text-black md:bottom-[86px] md:right-6 md:h-11 md:w-11"
        >
          <ArrowUp className="h-4 w-4 md:h-5 md:w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Floating WhatsApp & mobile call ---------------- */
export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 16 }}
          className="fixed bottom-4 right-4 z-[80] flex items-center gap-2 md:bottom-6 md:right-6"
        >
          <a
            href={COMPANY.phoneHref}
            aria-label={`Call ${COMPANY.phoneDisplay}`}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/55 bg-[#05080D]/92 text-[#F5D77A] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.8)] backdrop-blur-md transition hover:bg-[#D4AF37] hover:text-black sm:hidden"
          >
            <Phone className="h-5 w-5" />
          </a>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className="group relative flex items-center gap-2.5 rounded-full border border-[#25D366]/45 bg-[#05080D]/92 p-1.5 shadow-[0_10px_32px_-8px_rgba(37,211,102,0.5)] backdrop-blur-md sm:py-1.5 sm:pl-1.5 sm:pr-4"
            aria-label="Chat on WhatsApp"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white sm:h-10 sm:w-10">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/35" />
              <MessageCircle className="relative h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <span className="hidden sm:block">
              <span className="block text-[9.5px] font-semibold tracking-[0.18em] text-[#25D366]">CONFIDENTIAL</span>
              <span className="block text-[13px] font-semibold text-white">Chat on WhatsApp</span>
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Inner page hero ---------------- */
export function PageHero({
  eyebrow,
  title,
  accentWords = [],
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  accentWords?: string[];
  subtitle?: string;
  image?: string;
}) {
  const { pathname } = useLocation();
  const crumbs = pathname.split("/").filter(Boolean);
  return (
    <header className="relative flex min-h-[34vh] items-end overflow-hidden pb-9 pt-24 sm:min-h-[38vh] sm:pb-11 sm:pt-28 lg:min-h-[42vh] lg:pb-12 lg:pt-32">
      {image ? (
        <>
          <motion.img
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            src={image}
            alt={title}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#05080D]/82 via-[#05080D]/72 to-[#05080D]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05080D]/88 via-[#05080D]/42 to-transparent" />
        </>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0B1520_0%,#05080D_65%)]" />
      )}
      <div className="gold-line is-visible absolute inset-x-0 bottom-0" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 xl:px-8">
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] font-medium tracking-[0.18em] text-white/55 sm:text-[11px]"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="transition hover:text-[#F5D77A]">
            HOME
          </Link>
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-2">
              <ChevronRight className="h-3 w-3 shrink-0 text-[#D4AF37]" />
              <span className={i === crumbs.length - 1 ? "text-[#F5D77A]" : ""}>
                {c.replace(/-/g, " ").toUpperCase()}
              </span>
            </span>
          ))}
        </motion.nav>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="text-[11px] font-semibold tracking-[0.28em] text-[#D4AF37] sm:tracking-[0.32em] md:text-xs"
        >
          {eyebrow}
        </motion.p>
        <SplitHeading
          text={title}
          accentWords={accentWords}
          as="h1"
          className="h-section mt-2.5 max-w-3xl font-display font-semibold tracking-wide text-white"
        />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] md:text-[15px]"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </header>
  );
}
