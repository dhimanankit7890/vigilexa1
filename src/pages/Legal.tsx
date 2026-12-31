import { useEffect } from "react";
import { PageHero, Reveal } from "../components/ui";
import { COMPANY } from "../data/site";

function LegalShell({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 md:py-16">
      <Reveal>
        <p className="text-xs tracking-[0.22em] text-[#D4AF37]">LAST UPDATED: {updated}</p>
      </Reveal>
      <div className="prose-lux mt-5 space-y-6">{children}</div>
      <Reveal>
        <div className="mt-8 rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/5 p-5 text-sm leading-relaxed text-white/75">
          Questions about this {title.toLowerCase()}? Contact {COMPANY.name} at{" "}
          <a href={COMPANY.phoneHref} className="font-semibold text-[#F5D77A] hover:underline">
            {COMPANY.phoneDisplay}
          </a>{" "}
          or through our confidential enquiry form.
        </div>
      </Reveal>
    </div>
  );
}

export function PrivacyPolicy() {
  useEffect(() => {
    document.title = "Privacy Policy | Vigilexa Intelligence";
  }, []);
  return (
    <main className="bg-[#05080D]">
      <PageHero
        eyebrow="LEGAL"
        title="Privacy Policy"
        accentWords={["Privacy"]}
        subtitle="How we collect, use and protect your information — with confidentiality at the core."
      />
      <LegalShell title="Privacy Policy" updated="DECEMBER 2026">
        <section>
          <h2>1. OUR COMMITMENT TO CONFIDENTIALITY</h2>
          <p>Vigilexa Intelligence provides professional investigation and intelligence services where discretion is essential. We handle all enquiries, communications, case details and findings with strict confidentiality, sharing information only with the client through agreed private channels, except where disclosure is required by applicable law.</p>
        </section>
        <section>
          <h2>2. INFORMATION WE COLLECT</h2>
          <p>Through our public contact form we collect only what is needed to respond to your enquiry:</p>
          <ul>
            <li>Full name, email address and mobile number you provide</li>
            <li>Selected investigation service and preferred contact method</li>
            <li>Brief message describing your concern (please do not include identity documents, passwords or private third-party data)</li>
          </ul>
        </section>
        <section>
          <h2>3. HOW WE USE YOUR INFORMATION</h2>
          <ul>
            <li>To respond to your enquiry and arrange a confidential consultation</li>
            <li>To assess whether your matter can be handled lawfully and ethically</li>
            <li>To communicate case updates through your preferred channel</li>
          </ul>
          <p>We do not sell, rent or disclose your personal information to third parties for marketing purposes.</p>
        </section>
        <section>
          <h2>4. WHAT WE NEVER ASK FOR PUBLICLY</h2>
          <p>We never request sensitive investigation evidence, identity documents, passwords or private third-party information through the public contact form. If additional material is needed, secure next steps will be guided personally after first contact.</p>
        </section>
        <section>
          <h2>5. DATA SECURITY & RETENTION</h2>
          <p>Enquiry emails are transmitted via our configured email service to the company's Gmail address. Access is limited to authorized personnel. We retain enquiry records only for as long as necessary to serve you and meet legal obligations, and we take reasonable steps to protect information against unauthorized access.</p>
        </section>
        <section>
          <h2>6. YOUR RIGHTS</h2>
          <p>You may request access, correction or deletion of your personal information by contacting us directly. We will respond within a reasonable timeframe and in accordance with applicable law.</p>
        </section>
        <section>
          <h2>7. CHANGES TO THIS POLICY</h2>
          <p>We may update this policy from time to time. The latest version will always be available on this page with an updated revision date.</p>
        </section>
      </LegalShell>
    </main>
  );
}

export function Terms() {
  useEffect(() => {
    document.title = "Terms & Conditions | Vigilexa Intelligence";
  }, []);
  return (
    <main className="bg-[#05080D]">
      <PageHero
        eyebrow="LEGAL"
        title="Terms and Conditions"
        accentWords={["Terms"]}
        subtitle="The terms governing use of this website and engagement of our services."
      />
      <LegalShell title="Terms and Conditions" updated="DECEMBER 2026">
        <section>
          <h2>1. NATURE OF SERVICES</h2>
          <p>Vigilexa Intelligence offers professional investigation and intelligence services including matrimonial investigation, background verification, corporate investigation, missing person trace assistance, surveillance services and cyber investigation support. All services are provided strictly within applicable legal and privacy requirements.</p>
        </section>
        <section>
          <h2>2. LAWFUL & ETHICAL SCOPE</h2>
          <ul>
            <li>We accept only engagements that can be conducted lawfully and ethically</li>
            <li>We do not undertake matters involving unlawful access, harassment, intrusion or invasion of privacy</li>
            <li>Clients must provide truthful information and hold necessary authority for requested checks</li>
            <li>We reserve the right to decline or discontinue any matter that falls outside lawful scope</li>
          </ul>
        </section>
        <section>
          <h2>3. CONSULTATIONS & ENGAGEMENT</h2>
          <p>Website enquiries and initial consultations are for understanding your requirements and do not constitute an engagement. A formal engagement begins only after case assessment, written agreement on scope and applicable terms.</p>
        </section>
        <section>
          <h2>4. REPORTS & FINDINGS</h2>
          <p>Findings are reported honestly based on information lawfully gathered during the engagement. While we apply professional diligence, outcomes depend on available information and circumstances beyond our control. We make no guarantees of specific results.</p>
        </section>
        <section>
          <h2>5. CLIENT CONFIDENTIALITY</h2>
          <p>Clients agree to handle reports and findings responsibly and to use them only for lawful purposes. Reports are prepared for the engaging client and should not be misused or disclosed in ways that violate the rights of others or applicable law.</p>
        </section>
        <section>
          <h2>6. WEBSITE USE</h2>
          <p>This website's content is for general information and does not constitute legal advice. You agree not to misuse the contact form, submit false information, or attempt to disrupt the website's operation.</p>
        </section>
        <section>
          <h2>7. LIMITATION OF LIABILITY</h2>
          <p>To the maximum extent permitted by law, Vigilexa Intelligence shall not be liable for indirect or consequential losses arising from website use. Liability for engaged services shall be as set out in the written engagement terms.</p>
        </section>
      </LegalShell>
    </main>
  );
}
