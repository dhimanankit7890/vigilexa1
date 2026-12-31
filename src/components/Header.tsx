import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, Phone, ArrowRight, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, COMPANY } from "../data/site";
import { LogoLockup } from "./Logo";
import { cn } from "../utils/cn";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileServices(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash]);

  // Lock body scroll while drawer is open, close on Escape or desktop resize (xl >= 1280px)
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1280px)");
    const onResize = () => {
      if (mq.matches) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [mobileOpen]);

  const isHome = location.pathname === "/";
  const solid = scrolled || !isHome || mobileOpen;

  const goHash = (href: string) => {
    if (href.startsWith("/#")) {
      const hash = href.substring(1);
      if (location.pathname !== "/") {
        navigate(href);
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }
      setMobileOpen(false);
      setServicesOpen(false);
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-colors duration-300",
          solid
            ? "border-b border-[#D4AF37]/20 bg-[#05080D]/95 shadow-[0_10px_34px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl"
            : "bg-gradient-to-b from-[#05080D]/80 to-transparent"
        )}
      >
        {/* Top utility strip — desktop only (hidden on mobile & iPad) */}
        <div
          className={cn(
            "hidden overflow-hidden transition-all duration-300 xl:block",
            scrolled ? "max-h-0 opacity-0" : "max-h-9 opacity-100"
          )}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-1.5 text-[11px] tracking-[0.14em] text-white/60">
            <p className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              {COMPANY.taglineSmall} — {COMPANY.coverage.toUpperCase()}
            </p>
            <a href={COMPANY.phoneHref} className="flex items-center gap-2 transition hover:text-[#F5D77A]">
              <Phone className="h-3 w-3 text-[#D4AF37]" /> {COMPANY.phoneDisplay}
            </a>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent" />
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 xl:gap-6 xl:px-8 xl:py-3">
          <Link
            to="/"
            aria-label="Vigilexa Intelligence home"
            className="min-w-0 shrink-0 transition-transform duration-300 hover:scale-[1.02]"
          >
            <LogoLockup compact={scrolled} showTagline={false} />
          </Link>

          {/* Desktop nav — xl (1280px+) so mobile and iPads always use the drawer menu */}
          <nav className="hidden items-center gap-6 xl:flex 2xl:gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      cn(
                        "nav-link flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[12.5px] font-semibold tracking-[0.16em] text-white/85 transition hover:text-white",
                        (isActive || location.pathname.startsWith("/services")) && "active"
                      )
                    }
                  >
                    {link.label.toUpperCase()}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 text-[#D4AF37] transition-transform duration-300",
                        servicesOpen && "rotate-180"
                      )}
                    />
                  </NavLink>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-4"
                      >
                        <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#0B1520]/98 shadow-[0_26px_70px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
                          <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
                          <div className="grid grid-cols-2 gap-1 p-2.5">
                            {link.children.map((child, i) => (
                              <Link
                                key={child.href}
                                to={child.href}
                                onClick={() => setServicesOpen(false)}
                                className="group flex items-start justify-between gap-2.5 rounded-xl p-3 transition hover:bg-[#D4AF37]/10"
                              >
                                <span>
                                  <span className="flex items-center gap-2 text-[13px] font-semibold text-white group-hover:text-[#F5D77A]">
                                    <span className="text-[10px] font-bold tracking-widest text-[#D4AF37]/75">
                                      0{i + 1}
                                    </span>
                                    {child.label}
                                  </span>
                                  <span className="mt-0.5 block text-xs text-white/55">{child.desc}</span>
                                </span>
                                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#D4AF37] opacity-0 transition group-hover:opacity-100" />
                              </Link>
                            ))}
                          </div>
                          <Link
                            to="/services"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-center justify-center gap-2 border-t border-[#D4AF37]/15 bg-[#D4AF37]/5 py-2.5 text-[12px] font-semibold tracking-[0.22em] text-[#F5D77A] transition hover:bg-[#D4AF37]/12"
                          >
                            VIEW ALL SERVICES <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : link.href.startsWith("/#") ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => goHash(link.href)}
                  className="nav-link shrink-0 cursor-pointer whitespace-nowrap text-[12.5px] font-semibold tracking-[0.16em] text-white/85 transition hover:text-white"
                >
                  {link.label.toUpperCase()}
                </button>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.href}
                  className={({ isActive }) =>
                    cn(
                      "nav-link shrink-0 whitespace-nowrap text-[12.5px] font-semibold tracking-[0.16em] text-white/85 transition hover:text-white",
                      isActive && "active"
                    )
                  }
                >
                  {link.label.toUpperCase()}
                </NavLink>
              )
            )}
          </nav>

          <div className="hidden shrink-0 xl:block">
            <Link
              to="/contact"
              className="btn-gold inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-[12.5px] font-bold tracking-[0.14em]"
            >
              GET CONSULTATION <ArrowRight className="relative z-10 h-4 w-4" />
            </Link>
          </div>

          {/* Mobile & iPad actions — visible below 1280px */}
          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <a
              href={COMPANY.phoneHref}
              aria-label={`Call ${COMPANY.phoneDisplay}`}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#05080D]/80 text-[#F5D77A] backdrop-blur-md transition hover:bg-[#D4AF37]/15 sm:inline-flex md:w-auto md:gap-2 md:px-4"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span className="hidden whitespace-nowrap text-[11px] font-semibold tracking-[0.12em] md:inline">
                {COMPANY.phoneDisplay}
              </span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="relative z-10 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/65 bg-[#05080D]/85 text-[#F5D77A] shadow-[0_4px_18px_rgba(0,0,0,0.5)] backdrop-blur-md transition hover:border-[#F5D77A] hover:bg-[#D4AF37]/15 active:scale-95 sm:h-11 sm:w-11"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 shrink-0" strokeWidth={2.2} aria-hidden />
              ) : (
                <Menu className="h-5 w-5 shrink-0" strokeWidth={2.2} aria-hidden />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & iPad slide-over drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[85] bg-black/75 backdrop-blur-sm xl:hidden"
              aria-hidden
            />
            <motion.aside
              id="mobile-nav-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="fixed right-0 top-0 z-[86] flex h-[100dvh] w-[86%] max-w-[380px] flex-col overflow-hidden border-l border-[#D4AF37]/30 bg-[#05080D] shadow-[-20px_0_60px_rgba(0,0,0,0.8)] xl:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#D4AF37]/15 px-4 py-3.5 sm:px-5">
                <LogoLockup compact showTagline={false} />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/55 bg-[#D4AF37]/10 text-[#F5D77A] transition hover:bg-[#D4AF37] hover:text-black"
                >
                  <X className="h-5 w-5" strokeWidth={2.2} aria-hidden />
                </button>
              </div>

              <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-4 sm:px-5" aria-label="Mobile navigation">
                {NAV_LINKS.map((link, idx) =>
                  link.children ? (
                    <div key={link.label} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
                      <button
                        type="button"
                        onClick={() => setMobileServices((v) => !v)}
                        aria-expanded={mobileServices}
                        className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left font-display text-[17px] font-medium tracking-[0.12em] text-white"
                      >
                        {link.label.toUpperCase()}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-[#D4AF37] transition-transform duration-300",
                            mobileServices && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileServices && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-1 px-3 pb-3">
                              <Link
                                to="/services"
                                className="flex items-center justify-between rounded-lg bg-[#D4AF37]/12 px-3 py-2 text-xs font-bold tracking-[0.18em] text-[#F5D77A]"
                              >
                                ALL SERVICES
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                              {link.children.map((c) => (
                                <Link
                                  key={c.href}
                                  to={c.href}
                                  className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-3 py-2.5 text-sm text-white/85 transition hover:bg-[#D4AF37]/12 hover:text-[#F5D77A]"
                                >
                                  <span>{c.label}</span>
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : link.href.startsWith("/#") ? (
                    <motion.button
                      key={link.label}
                      type="button"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx }}
                      onClick={() => goHash(link.href)}
                      className="block w-full cursor-pointer rounded-xl px-4 py-3.5 text-left font-display text-[17px] font-medium tracking-[0.12em] text-white transition hover:bg-[#D4AF37]/10 hover:text-[#F5D77A]"
                    >
                      {link.label.toUpperCase()}
                    </motion.button>
                  ) : (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx }}
                    >
                      <NavLink
                        to={link.href}
                        className={({ isActive }) =>
                          cn(
                            "block rounded-xl px-4 py-3.5 font-display text-[17px] font-medium tracking-[0.12em] text-white transition hover:bg-[#D4AF37]/10 hover:text-[#F5D77A]",
                            isActive && "bg-[#D4AF37]/12 text-[#F5D77A]"
                          )
                        }
                      >
                        {link.label.toUpperCase()}
                      </NavLink>
                    </motion.div>
                  )
                )}
              </nav>

              <div className="shrink-0 space-y-2.5 border-t border-[#D4AF37]/15 bg-[#04070C] p-4 sm:p-5">
                <Link
                  to="/contact"
                  className="btn-gold flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold tracking-[0.16em] sm:text-sm"
                >
                  GET CONSULTATION <ArrowRight className="relative z-10 h-4 w-4" />
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  className="btn-outline-gold flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold tracking-[0.14em] sm:text-sm"
                >
                  <Phone className="h-4 w-4" /> {COMPANY.phoneDisplay}
                </a>
                <p className="pt-0.5 text-center text-[9.5px] tracking-[0.22em] text-white/45">
                  {COMPANY.taglineSmall}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
