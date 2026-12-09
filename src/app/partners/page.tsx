import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { CTABand, LogoGrid, PageHero, SectionHeading } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Partners & Clients",
  description: "Genuine OEM equipment from Perkins, Cummins, ABB, Schneider Electric and more — trusted by leading Nigerian banks, telecoms and developers.",
  alternates: { canonical: "/partners" },
};

export default function PartnersPage() {
  return (
    <>
      <PageHero
        index="05"
        eyebrow="Partners & clients"
        title={<>Genuine equipment. <span className="text-amber">Proven relationships.</span></>}
        intro="We specify and supply only genuine OEM equipment — and we are trusted by some of Nigeria's most demanding organisations."
      />
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Equipment manufacturers" title="The brands we supply, install and maintain." />
          <div className="mt-14"><LogoGrid kind="manufacturers" /></div>
        </div>
      </section>
      <section className="border-t border-ink/10 bg-paper-2 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Corporate clients" title="Organisations served across the group." />
          <div className="mt-14"><LogoGrid kind="clients" /></div>
        </div>
      </section>
      <section className="bg-ink py-24 text-white">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Associated company</span>
            <h2 className="mt-5 text-3xl font-extrabold sm:text-5xl">{site.associate.name}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel-300">{site.associate.summary}</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:justify-self-end">
            <a href={site.associate.url} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark">
              Visit {site.associate.name} <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
      <CTABand />
    </>
  );
}
