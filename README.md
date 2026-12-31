# VIGILEXA INTELLIGENCE — Professional Investigation & Intelligence Services

Cinematic black & gold luxury website for a professional investigation agency. Built with React + Vite + Tailwind CSS v4, Framer Motion, GSAP + ScrollTrigger, React Router, EmailJS and React Hot Toast.

**Tagline:** Truth | Discretion | Your Security · **Motto:** Because Truth Matters
**Contact:** +91 92536 00439 · WhatsApp: https://wa.me/919253600439

## ✨ Features
- Animated logo loader (scale reveal, gold sweep, particles, letter-by-letter name, progress bar ~2.5s, cinematic exit)
- Sticky transparent → solid header, services dropdown, active links, full-height mobile drawer
- Full-screen parallax hero with staggered reveals + scroll indicator
- Trust cards, About with image-mask reveal & parallax, 6 dynamic service cards
- Dynamic service detail pages (`/services/:slug`) with prev/next + related
- Why Choose Us, animated 4-step timeline, cinematic CTA banner, accordion FAQ
- EmailJS contact form (validation, honeypot, rate-limit, toasts) + floating WhatsApp
- Premium footer, scroll progress, back-to-top, magnetic buttons, GSAP gold-line draws
- SEO: meta/OG, sitemap, robots, semantic HTML, lazy images, code-split routes
- Responsive 320px → 1920px+, `prefers-reduced-motion` support

## 🧱 Project structure
```
src/
  data/          site.ts (company/nav/images)  services.ts  content.ts (trust/why/process/faq)
  components/    Logo.tsx  Loader.tsx  Header.tsx  Footer.tsx  ui.tsx  icons.tsx
                 ServiceCard.tsx  ContactForm.tsx
  sections/      Hero.tsx  Trust.tsx  AboutPreview.tsx  ServicesGrid.tsx
                 WhyProcess.tsx  CTA.tsx  FAQ.tsx
  pages/         Home.tsx  About.tsx  Services.tsx  ServiceDetail.tsx
                 Contact.tsx  Legal.tsx  NotFound.tsx
  App.tsx  main.tsx  index.css  vite-env.d.ts
public/  favicon.svg  robots.txt  sitemap.xml
.env.example  EMAILJS_SETUP.md
```

## 🚀 Quick start (npm only)
```bash
npm install
cp .env.example .env        # add EmailJS keys (see EMAILJS_SETUP.md)
npm run dev                 # → http://localhost:5173
npm run build               # production build → dist/
npm run preview             # preview production build
```

## 🔑 Environment variables
| Var | Purpose |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | EmailJS → Email Services → Gmail service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS → Email Templates → enquiry template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS → Account → Public Key |

Without these, the form shows a toast directing visitors to call/WhatsApp.

## ☁️ Deploy — Vercel
1. Push to GitHub → https://vercel.com → **New Project** → import repo.
2. Framework: **Vite** (auto-detected). Build: `npm run build`, Output: `dist`.
3. Add the 3 `VITE_…` env vars in **Settings → Environment Variables**.
4. Deploy. SPA rewrites for React Router are automatic on Vercel.

## ☁️ Deploy — Netlify
1. https://app.netlify.com → **Add new site → Import an existing project**.
2. Build command: `npm run build`, Publish directory: `dist`.
3. Add the 3 `VITE_…` env vars in **Site settings → Environment variables**.
4. Add a `_redirects` file in `public/` with `/*  /index.html  200` (recommended for router).
5. Deploy.

## 🧪 Routes
`/` · `/about` · `/services` · `/services/:slug` · `/contact` · `/privacy-policy` · `/terms-and-conditions` · `*` → 404

## 🎨 Brand
- Ink `#05080D` · Navy `#0B1520` · Gold `#D4AF37` · Light gold `#F5D77A` · Mist `#A1A1AA`
- Headings: Oswald / Montserrat · Body: Inter
