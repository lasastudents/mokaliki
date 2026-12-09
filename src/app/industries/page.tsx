import type { Metadata } from "next";
import { CTABand, PageHero } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description: "Maintenance and engineering for banking, telecoms, manufacturing, real estate, government, hospitality, healthcare, logistics and energy in Nigeria.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="Industries"
        title={<>Where reliability <span className="text-amber">is not optional.</span></>}
        intro="We understand the operating realities of each sector we serve — from banking-hall hours to telecom site access — and plan our engineering around them."
      />
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x">
          <div className="grid gap-px bg-ink/10 md:grid-cols-2">
            {industries.map((ind, i) => (
              <Reveal key={ind.title} delay={(i % 2) * 0.08} className="h-full">
                <article className="group flex h-full flex-col gap-5 bg-paper p-8 transition-colors duration-500 hover:bg-ink sm:flex-row sm:gap-6 sm:p-12">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center border border-ink/15 text-amber transition-colors group-hover:border-amber">
                    <Icon name={ind.icon} className="h-8 w-8" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-steel-400">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="mt-1 text-2xl font-bold transition-colors group-hover:text-white">{ind.title}</h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-steel-600 transition-colors group-hover:text-steel-300">{ind.summary}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTABand title="Don't see your sector?" text="Our engineers work across commercial, industrial and public facilities of every size. Tell us about yours." />
    </>
  );
}
