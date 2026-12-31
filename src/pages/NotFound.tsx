import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, SearchX, ArrowRight } from "lucide-react";
import { LogoMark } from "../components/Logo";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found | Vigilexa Intelligence";
  }, []);
  return (
    <main className="relative flex min-h-[82svh] items-center justify-center overflow-hidden bg-[#05080D] px-4 py-16 pt-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[110px]" />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)", backgroundSize: "34px 34px" }}
      />
      <div className="relative z-10 max-w-xl text-center">
        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55 }}>
          <LogoMark className="mx-auto h-16 w-16 opacity-70 sm:h-20 sm:w-20" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.55 }}>
          <p className="mt-5 flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.3em] text-[#D4AF37]">
            <SearchX className="h-4 w-4" /> CASE FILE NOT FOUND
          </p>
          <h1 className="mt-3 font-display text-6xl font-bold tracking-wide text-white sm:text-7xl md:text-8xl">
            4<span className="text-metallic">0</span>4
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] md:text-[15px]">
            The page you are looking for has been moved, sealed or never existed. Our investigators suggest returning to
            base.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-bold tracking-[0.14em] sm:w-auto sm:text-[13px]"
            >
              <Home className="relative z-10 h-4 w-4" /> BACK TO HOME
            </Link>
            <Link
              to="/contact"
              className="btn-outline-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-bold tracking-[0.14em] sm:w-auto sm:text-[13px]"
            >
              CONTACT US <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
