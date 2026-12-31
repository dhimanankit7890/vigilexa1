export const COMPANY = {
  name: "Vigilexa Intelligence",
  shortName: "VIGILEXA",
  tagline: "Truth | Discretion | Your Security",
  taglineSmall: "TRUTH | DISCRETION | YOUR SECURITY",
  motto: "Because Truth Matters",
  description:
    "Vigilexa Intelligence provides professional investigation and intelligence services with a focus on confidentiality, accuracy and responsible information gathering.",
  footerTagline: "People On Your Side. Facts In Your Hands. Evidence For Clear Decisions.",
  footerMission: "Your Peace of Mind Is Our Mission.",
  phoneDisplay: "+91 92536 00439",
  phoneHref: "tel:+919253600439",
  whatsapp: "https://wa.me/919253600439",
  whatsappMessage:
    "Hello Vigilexa Intelligence, I would like to request a confidential consultation regarding your investigation services.",
  emailPlaceholder: "Contact via enquiry form",
  coverage: "Pan India & International Support",
};

export const getWhatsAppLink = (customMessage?: string) => {
  const msg = customMessage || COMPANY.whatsappMessage;
  return `${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;
};

export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Matrimonial Investigation", href: "/services/matrimonial-investigation", desc: "Pre & post-marriage verification" },
      { label: "Background Verification", href: "/services/background-verification", desc: "Personal, professional & tenancy" },
      { label: "Corporate Investigation", href: "/services/corporate-investigation", desc: "Fraud, employee & due diligence" },
      { label: "Missing Person Trace", href: "/services/missing-person-trace", desc: "Locate loved ones responsibly" },
      { label: "Surveillance Services", href: "/services/surveillance-services", desc: "Discreet professional field ops" },
      { label: "Cyber Investigation", href: "/services/cyber-investigation", desc: "Digital evidence & online fraud" },
    ],
  },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Contact Us", href: "/contact" },
];

export const IMAGES = {
  hero: "https://images.pexels.com/photos/8388224/pexels-photo-8388224.jpeg?auto=compress&cs=tinysrgb&w=1920",
  heroAlt: "Professional investigator conducting a discreet night surveillance operation",
  aboutMain:
    "https://images.pexels.com/photos/7319078/pexels-photo-7319078.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
  aboutSecondary:
    "https://images.pexels.com/photos/8388225/pexels-photo-8388225.jpeg?auto=compress&cs=tinysrgb&w=800",
  ctaBg: "https://images.pexels.com/photos/5414582/pexels-photo-5414582.jpeg?auto=compress&cs=tinysrgb&w=1920",
  evidence:
    "https://images.pexels.com/photos/7319074/pexels-photo-7319074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
};
