import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { LoaderGate } from "./components/Loader";
import { ScrollToTop, ScrollProgress, BackToTop, FloatingWhatsApp } from "./components/ui";
import { LogoMark } from "./components/Logo";

// Route-based code splitting
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PrivacyPolicy = lazy(() => import("./pages/Legal").then((m) => ({ default: m.PrivacyPolicy })));
const Terms = lazy(() => import("./pages/Legal").then((m) => ({ default: m.Terms })));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#05080D]">
      <div className="flex flex-col items-center gap-4">
        <LogoMark className="h-12 w-12 animate-pulse" />
        <div className="h-[2px] w-36 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-[shine_1.2s_linear_infinite] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
        </div>
      </div>
    </div>
  );
}

/** Lightweight IntersectionObserver replacing GSAP ScrollTrigger for gold-line dividers */
function GoldLineObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const attach = () => {
      const lines = Array.from(document.querySelectorAll<HTMLElement>(".gold-line:not(.is-visible)"));
      if (!lines.length) return undefined;
      if (reduce || !("IntersectionObserver" in window)) {
        lines.forEach((el) => el.classList.add("is-visible"));
        return undefined;
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      lines.forEach((el) => io.observe(el));
      return () => io.disconnect();
    };

    let cleanup = attach();
    const timer = window.setTimeout(() => {
      cleanup?.();
      cleanup = attach();
    }, 250);

    return () => {
      window.clearTimeout(timer);
      cleanup?.();
    };
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <LoaderGate>
        <ScrollToTop />
        <GoldLineObserver />
        <ScrollProgress />
        <Header />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Footer />
        <FloatingWhatsApp />
        <BackToTop />
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#0B1520",
              color: "#fff",
              border: "1px solid rgba(212,175,55,0.35)",
              borderRadius: "14px",
              fontSize: "14px",
            },
            success: { iconTheme: { primary: "#D4AF37", secondary: "#05080D" } },
          }}
        />
      </LoaderGate>
    </BrowserRouter>
  );
}
