import type { Metadata } from "next";
import { CTABand, PageHero, SectionHeading, ServiceCard } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Generators, LV switchgear, solar hybrid systems, mechanical and HVAC, fleet maintenance, facility maintenance and power audits across Nigeria.",
  alternates: { canonical: "/services" },
};

const models = [
  { t: "Project delivery", d: "Turnkey design, supply, installation and commissioning for new systems and upgrades." },
  { t: "Maintenance contracts", d: "Planned preventive maintenance with agreed SLAs, response times and monthly reports." },
  { t: "On-call & emergency", d: "Rapid breakdown response for clients without a contract, priced transparently up-front." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="02"
        eyebrow="Services"
        title={<>Integrated engineering, <span className="text-amber">end to end.</span></>}
        intro="Every discipline your facility depends on — engineered, installed and maintained by one accountable team."
      />
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ink py-24 text-white sm:py-32">
        <div className="container-x">
          <SectionHeading dark eyebrow="Engagement models" title="Work with us the way your operation runs." />
          <div className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">
            {models.map((m, i) => (
              <Reveal key={m.t} delay={i * 0.08} className="h-full">
                <div className="h-full bg-ink p-10">
                  <span className="font-mono text-xs text-amber">0{i + 1}</span>
                  <h3 className="mt-4 text-2xl font-bold">{m.t}</h3>
                  <p className="mt-3 leading-relaxed text-steel-400">{m.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}
