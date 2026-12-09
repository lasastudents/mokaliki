import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CTABand, EngineeringVisual, PageHero, SectionHeading } from "@/components/blocks";
import { CountUp, Reveal } from "@/components/Reveal";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description: "Mokaliki is an integrated maintenance and engineering services company in Nigeria, combining power, electrical, mechanical, fleet and facility engineering.",
  alternates: { canonical: "/about" },
};

const values = [
  { t: "Integrity", d: "We tell clients what their site actually needs — not what is easiest to sell." },
  { t: "Quality", d: "Genuine OEM equipment, qualified engineers and proven installation methods." },
  { t: "Reliability", d: "When you call, we respond — including nights, weekends and emergencies." },
  { t: "Partnership", d: "We measure success over the life of the asset, not the day of handover." },
];

const timeline = [
  { y: "2003", t: "Engineering roots", d: "Our associated company begins delivering power and electrical engineering in Lagos." },
  { y: "2010s", t: "National footprint", d: "Branch coverage grows to Abuja, Port Harcourt, Ibadan, Akure and Oshogbo." },
  { y: "2025", t: "Mokaliki launches", d: "A verified, accountable maintenance network built for Lagos's drivers and fleets." },
  { y: "Today", t: "Integrated services", d: "Power, electrical, mechanical, fleet and facility maintenance under one roof." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="01"
        eyebrow="About Mokaliki"
        title={<>Engineering discipline. <span className="text-amber">Maintenance accountability.</span></>}
        intro="We exist to keep the equipment that powers Nigerian businesses running — safely, efficiently and without excuses."
      />

      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <EngineeringVisual variant={2} label="Engineering team · Field operations" className="aspect-[4/5] w-full" />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Who we are" title="One partner for every critical system on your site." />
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-steel-600">
                <p>
                  Mokaliki is an integrated maintenance and engineering services company headquartered in Lagos. We design, supply,
                  install and maintain power generation, electrical, solar, mechanical and fleet systems for commercial, industrial and
                  public-sector clients.
                </p>
                <p>
                  Working alongside our associated company,{" "}
                  <a href={site.associate.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-amber decoration-2 underline-offset-4">
                    {site.associate.name}
                  </a>
                  , we bring more than two decades of power-engineering experience together with a verified, technology-led maintenance
                  network — so clients get the depth of a specialist contractor with the responsiveness of a modern service company.
                </p>
              </div>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-px bg-ink/10">
              {site.stats.map((s) => (
                <div key={s.label} className="bg-paper p-5">
                  <div className="font-display text-3xl font-black"><CountUp to={s.value} suffix={s.suffix} /></div>
                  <div className="mt-1 text-sm text-steel-600">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal className="border-l-2 border-amber pl-8">
            <span className="eyebrow">Mission</span>
            <p className="mt-5 font-display text-2xl font-bold leading-snug sm:text-3xl">
              To deliver dependable, honest engineering and maintenance that keeps our clients&apos; operations running.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="border-l-2 border-white/20 pl-8">
            <span className="eyebrow">Vision</span>
            <p className="mt-5 font-display text-2xl font-bold leading-snug sm:text-3xl">
              To be Nigeria&apos;s most trusted integrated maintenance and engineering partner.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="What we hold ourselves to." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.08}>
                <div className="h-full border border-ink/10 bg-white p-8">
                  <span className="font-mono text-xs text-amber">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold">{v.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-steel-600">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper-2 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Our journey" title="Two decades of engineering, one integrated company." />
          <ol className="relative mt-16 grid gap-10 border-l border-ink/15 pl-8 md:grid-cols-4 md:border-l-0 md:border-t md:pl-0 md:pt-10">
            {timeline.map((t, i) => (
              <Reveal key={t.y} delay={i * 0.1}>
                <li className="relative">
                  <span className="absolute -left-[37px] top-1.5 h-3 w-3 bg-amber md:-top-[46px] md:left-0" />
                  <div className="font-display text-3xl font-black text-amber">{t.y}</div>
                  <h3 className="mt-3 text-lg font-bold">{t.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-steel-600">{t.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="container-x flex flex-col items-start justify-between gap-8 border border-ink/10 bg-white p-10 md:flex-row md:items-center">
          <div>
            <span className="eyebrow">Careers</span>
            <h2 className="mt-4 text-3xl font-extrabold">Engineers and technicians: build with us.</h2>
            <p className="mt-3 max-w-xl text-steel-600">We are always looking for qualified, verifiable talent across electrical, mechanical and automotive disciplines.</p>
          </div>
          <Link href="/contact?topic=careers" className="btn-primary shrink-0">
            Get in touch <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CTABand />
    </>
  );
}
