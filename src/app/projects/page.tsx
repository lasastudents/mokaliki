import type { Metadata } from "next";
import { CTABand, EngineeringVisual, PageHero } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected generator, LV switchgear, solar hybrid, facility and fleet maintenance projects delivered across Nigeria.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        index="04"
        eyebrow="Projects"
        title={<>Engineering, <span className="text-amber">delivered.</span></>}
        intro="A selection of recent work. Client names are withheld where confidentiality agreements apply."
      />
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1} className={i % 2 ? "md:mt-24" : ""}>
              <article className="group">
                <div className="relative overflow-hidden">
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
                  ) : (
                    <EngineeringVisual variant={i} className="aspect-[4/3] w-full transition duration-700 group-hover:scale-105" />
                  )}
                  <span className="absolute left-0 top-0 bg-amber px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                    {p.service}
                  </span>
                </div>
                <dl className="mt-6 grid grid-cols-3 border-y border-ink/10 py-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <div><dt className="text-steel-400">Client</dt><dd className="mt-1 text-ink">{p.client}</dd></div>
                  <div><dt className="text-steel-400">Location</dt><dd className="mt-1 text-ink">{p.location}</dd></div>
                  <div><dt className="text-steel-400">Year</dt><dd className="mt-1 text-ink">{p.year}</dd></div>
                </dl>
                <h2 className="mt-5 text-2xl font-bold">{p.title}</h2>
                <p className="mt-3 leading-relaxed text-steel-600">{p.summary}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CTABand title="Planning a project?" />
    </>
  );
}
