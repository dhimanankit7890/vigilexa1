export interface Service {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  longDescription: string[];
  image: string;
  imageAlt: string;
  icon: string;
  features: string[];
  deliverables: string[];
  faqs?: { q: string; a: string }[];
}

export const SERVICES: Service[] = [
  {
    id: "01",
    slug: "matrimonial-investigation",
    number: "01",
    title: "Matrimonial Investigation",
    shortTitle: "Matrimonial",
    tagline: "Pre & Post Marriage Verification",
    description:
      "Pre and post-marriage verification through lawful and privacy-respecting methods.",
    longDescription: [
      "Marriage is one of life's most significant decisions. Our matrimonial investigation services help families and individuals verify essential background details before and after marriage — conducted lawfully, discreetly and with deep respect for privacy.",
      "We verify identity, education, employment, lifestyle, social reputation, marital history and other relevant aspects through responsible fieldwork and authorized checks. Every finding is documented with clarity so you can proceed with confidence.",
    ],
    image:
      "https://images.pexels.com/photos/41842051/pexels-photo-41842051.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "Elegant couple entering a wedding venue — matrimonial verification",
    icon: "heart",
    features: [
      "Pre-matrimonial background profiling",
      "Identity, education & employment checks",
      "Lifestyle & social reputation review",
      "Post-marriage concern resolution",
      "Fully confidential handling",
    ],
    deliverables: ["Verified profile summary", "Evidence-supported observations", "Clear written findings report"],
  },
  {
    id: "02",
    slug: "background-verification",
    number: "02",
    title: "Background Verification",
    shortTitle: "Background",
    tagline: "Personal, Professional & Tenancy Checks",
    description:
      "Personal, professional and tenancy verification with appropriate authorization.",
    longDescription: [
      "Whether you are hiring, renting, onboarding a partner or building trust in a new relationship, verified information matters. Our background verification services cover personal, professional and tenancy checks — always with appropriate authorization.",
      "We confirm identity documents, address history, employment credentials, references and public-record information through systematic, lawful processes designed to protect your interests.",
    ],
    image:
      "https://images.pexels.com/photos/4894821/pexels-photo-4894821.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "Professional businessman with briefcase — background verification",
    icon: "id",
    features: [
      "Identity & address verification",
      "Employment & education validation",
      "Tenant screening & reference checks",
      "Domestic staff verification support",
      "Authorization-based process",
    ],
    deliverables: ["Verification checklist report", "Document cross-check summary", "Risk observations & guidance"],
  },
  {
    id: "03",
    slug: "corporate-investigation",
    number: "03",
    title: "Corporate Investigation",
    shortTitle: "Corporate",
    tagline: "Fraud, Employee Verification & Due Diligence",
    description:
      "Corporate fraud investigation, employee verification and business due diligence.",
    longDescription: [
      "Businesses face risks from internal fraud, misrepresentation and unreliable partnerships. Our corporate investigation services support organizations with discreet fact-finding — from employee verification to vendor due diligence and workplace concern reviews.",
      "We work closely with management and legal counsel where appropriate, maintaining strict confidentiality while delivering structured, evidence-based findings that support sound business decisions.",
    ],
    image:
      "https://images.pexels.com/photos/7433853/pexels-photo-7433853.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "Business professionals in a strategic meeting — corporate investigation",
    icon: "briefcase",
    features: [
      "Employee & executive verification",
      "Vendor & partner due diligence",
      "Workplace misconduct fact-finding",
      "Fraud indicator reviews",
      "Board-level confidential reporting",
    ],
    deliverables: ["Due-diligence dossier", "Chronological findings", "Executive summary for decision-makers"],
  },
  {
    id: "04",
    slug: "missing-person-trace",
    number: "04",
    title: "Missing Person Trace",
    shortTitle: "Missing Person",
    tagline: "Locate Loved Ones",
    description:
      "Responsible assistance in locating missing loved ones in coordination with appropriate authorities where necessary.",
    longDescription: [
      "When someone you care about goes missing, every moment matters. Our missing person trace services provide compassionate, responsible assistance — gathering and verifying information, following lawful leads and coordinating with appropriate authorities where necessary.",
      "We approach each case with sensitivity and urgency, keeping families informed while respecting legal procedures and the privacy of all parties involved.",
    ],
    image:
      "https://images.pexels.com/photos/6495716/pexels-photo-6495716.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "Lone figure on a foggy night street — missing person trace",
    icon: "users",
    features: [
      "Lead development & verification",
      "Last-known-contact tracing",
      "Digital footprint review (authorized)",
      "Coordination with authorities",
      "Family liaison & updates",
    ],
    deliverables: ["Case timeline & lead log", "Verified sightings summary", "Handover notes for authorities"],
  },
  {
    id: "05",
    slug: "surveillance-services",
    number: "05",
    title: "Surveillance Services",
    shortTitle: "Surveillance",
    tagline: "Discreet & Professional Field Operations",
    description:
      "Professional field investigation services conducted within applicable legal and privacy requirements.",
    longDescription: [
      "Our surveillance services provide discreet, professional field observation for matrimonial, corporate and personal matters — conducted strictly within applicable legal and privacy requirements.",
      "Trained field investigators document movements and activities with time-stamped photo and video evidence where lawful, delivering objective, court-conscious reporting without intrusion beyond the authorized scope.",
    ],
    image:
      "https://images.pexels.com/photos/30546987/pexels-photo-30546987.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "CCTV camera monitoring city traffic — surveillance services",
    icon: "camera",
    features: [
      "Static & mobile observation",
      "Time-stamped photo/video documentation",
      "Movement & activity logging",
      "Multi-investigator coverage",
      "Lawful, scope-limited operations",
    ],
    deliverables: ["Daily observation logs", "Time-stamped media annexure", "Consolidated surveillance report"],
  },
  {
    id: "06",
    slug: "cyber-investigation",
    number: "06",
    title: "Cyber Investigation",
    shortTitle: "Cyber",
    tagline: "Digital Evidence & Online Fraud Cases",
    description:
      "Digital evidence analysis, online fraud investigation and authorized cyber investigation support.",
    longDescription: [
      "Online fraud, impersonation, harassment and data misuse require specialized expertise. Our cyber investigation services support victims and organizations with digital evidence analysis and authorized investigation — preserving evidence integrity from the start.",
      "We assist with social media misuse, financial fraud trails, email analysis and online identity concerns, guiding you on proper evidence preservation and reporting channels.",
    ],
    image:
      "https://images.pexels.com/photos/5380603/pexels-photo-5380603.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    imageAlt: "Dark operations room with code on monitors — cyber investigation",
    icon: "monitor",
    features: [
      "Online fraud trail analysis",
      "Social media misuse review",
      "Digital evidence preservation",
      "Email & message authentication support",
      "Reporting & escalation guidance",
    ],
    deliverables: ["Evidence preservation log", "Technical findings summary", "Action & reporting roadmap"],
  },
];

export const getServiceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const SERVICE_OPTIONS = SERVICES.map((s) => s.title);
