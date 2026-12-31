import { useEffect } from "react";
import { PageHero, SectionHeading } from "../components/ui";
import { IMAGES } from "../data/site";
import { SERVICES } from "../data/services";
import ServiceCard from "../components/ServiceCard";
import CTA from "../sections/CTA";
import { Process } from "../sections/WhyProcess";

export default function Services() {
  useEffect(() => {
    document.title = "Our Investigation Services | Vigilexa Intelligence";
  }, []);

  return (
    <main>
      <PageHero
        eyebrow="COMPLETE RANGE OF SOLUTIONS"
        title="Our Investigation Services"
        accentWords={["Investigation"]}
        subtitle="Six specialised practices — each conducted lawfully, discreetly and documented with evidence-based reporting."
        image={IMAGES.evidence}
      />
      <section className="bg-[#05080D] py-12 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-8">
          <SectionHeading
            eyebrow="CHOOSE YOUR SERVICE"
            title="A Complete Range of Investigation Solutions"
            accentWords={["Investigation"]}
            subtitle="Select a service to view scope, approach and deliverables — or contact us for a tailored consultation."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
      <Process />
      <CTA />
    </main>
  );
}
