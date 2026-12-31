import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LogoMark } from "./Logo";

const NAME = "VIGILEXA";

function GoldParticles({ count = 26 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: 50 + (Math.sin(i * 2.7) * 34 + (Math.random() * 10 - 5)),
        top: 52 + (Math.cos(i * 1.9) * 26 + (Math.random() * 8 - 4)),
        size: 2 + Math.random() * 3.5,
        delay: Math.random() * 1.8,
        duration: 2.2 + Math.random() * 2.2,
      })),
    [count]
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: "radial-gradient(circle, #F9E79A 0%, #D4AF37 60%, transparent 70%)",
            boxShadow: "0 0 8px rgba(212,175,55,0.8)",
            animation: `particleFloat ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
      {/* ambient glow */}
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-[90px]" />
    </div>
  );
}

export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    let timeoutId = 0;
    const start = performance.now();
    const DURATION = 2500;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / DURATION) * 100));
      setProgress(pct);
      if (elapsed < DURATION) {
        raf = requestAnimationFrame(tick);
      } else {
        timeoutId = window.setTimeout(onDone, 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timeoutId);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black"
      exit={{ opacity: 0, scale: 1.04, filter: "brightness(1.4)", pointerEvents: "none" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-label="Loading Vigilexa Intelligence"
    >
      <GoldParticles />

      <div className="relative z-10 flex flex-col items-center px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="logo-sweep rounded-full"
        >
          <LogoMark className="h-28 w-28 drop-shadow-[0_0_28px_rgba(212,175,55,0.35)] md:h-36 md:w-36" />
        </motion.div>

        {/* Company name letter by letter */}
        <div className="mt-6 flex items-center justify-center gap-[0.18em] overflow-hidden" aria-label="VIGILEXA">
          {NAME.split("").map((ch, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 26, rotateX: 60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.45 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-gradient-to-b from-[#F9E79A] via-[#F5D77A] to-[#A8842A] bg-clip-text font-display text-3xl font-semibold tracking-[0.18em] text-transparent md:text-5xl"
            >
              {ch}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, letterSpacing: "0.52em" }}
          transition={{ delay: 1.05, duration: 0.9, ease: "easeOut" }}
          className="mt-3 pl-2 font-heading text-[10px] font-semibold text-white/90 md:text-xs"
        >
          INTELLIGENCE
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.7 }}
          className="mt-4 flex items-center gap-2 sm:gap-3"
        >
          <span className="h-px w-5 bg-gradient-to-r from-transparent to-[#D4AF37] sm:w-8 md:w-14" />
          <p className="whitespace-nowrap text-[9px] font-medium tracking-[0.16em] text-[#D4AF37] sm:text-[10px] sm:tracking-[0.24em] md:text-[11px]">
            TRUTH&nbsp;&nbsp;|&nbsp;&nbsp;DISCRETION&nbsp;&nbsp;|&nbsp;&nbsp;YOUR SECURITY
          </p>
          <span className="h-px w-5 bg-gradient-to-l from-transparent to-[#D4AF37] sm:w-8 md:w-14" />
        </motion.div>

        {/* progress bar */}
        <div className="mt-8 w-56 md:w-72">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#9C7C1E] via-[#D4AF37] to-[#F9E79A] transition-[width] duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] tracking-[0.2em] text-white/40">
            <span>VERIFYING</span>
            <span className="text-[#D4AF37]">{progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function LoaderGate({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <AnimatePresence>{loading && <Loader onDone={() => setLoading(false)} />}</AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </>
  );
}
