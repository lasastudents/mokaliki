import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Clock3,
  Wrench,
  BadgeCheck,
} from "lucide-react";
import { Reveal, CountUp } from "@/components/Reveal";
import { HeroVisual } from "@/components/HeroVisual";
import {
  CTABand,
  EngineeringVisual,
  LogoMarquee,
  SectionHeading,
  ServiceCard,
} from "@/components/blocks";
import { Icon } from "@/components/Icon";
import {
  industries,
  projects,
  services,
  site,
  whatsappLink,
} from "@/lib/content";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

const process = [
  {
    t: "Site survey & assessment",
    d: "Engineers inspect your site, measure loads and document equipment condition.",
  },
  {
    t: "Engineered proposal",
    d: "A clear scope, OEM specification, timeline and fixed quotation — no surprises.",
  },
  {
    t: "Supply & installation",
    d: "Genuine OEM equipment installed, tested and commissioned to standard.",
  },
  {
    t: "Maintain & support",
    d: "Planned maintenance, SLA reporting and 24/7 emergency response.",
  },
];

const pillars = [
  {
    icon: BadgeCheck,
    t: "Genuine OEM equipment",
    d: "No grey-market imports. Every part is traceable to the manufacturer.",
  },
  {
    icon: ShieldCheck,
    t: "Qualified, verified engineers",
    d: "COREN-registered engineers and identity-verified technicians.",
  },
  {
    icon: Clock3,
    t: "Rapid response",
    d: "Emergency breakdown support around the clock, with clear SLAs.",
  },
  {
    icon: Wrench,
    t: "Full lifecycle ownership",
    d: "One partner from survey to decommissioning — accountable throughout.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="blueprint absolute inset-0" />
        <div className="absolute -left-40 top-1/3 h-[600px] w-[600px] rounded-full bg-amber/10 blur-[160px]" />
        <div className="container-x relative grid items-center gap-12 pb-16 pt-32 lg:min-h-[calc(100svh-110px)] lg:grid-cols-12 lg:pt-28">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">{site.hero.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-7 text-[2.6rem] font-black leading-[0.98] sm:text-6xl xl:text-[4.95rem]">
                {site.hero.title.split(" ").map((w, i, arr) =>
                  i >= arr.length - 2 ? (
                    <span key={i} className="text-amber">
                      {w}{" "}
                    </span>
                  ) : (
                    <span key={i}>{w} </span>
                  ),
                )}
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-steel-300">
                {site.hero.subtitle}
              </p>
            </Reveal>
            <Reveal
              delay={0.24}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Link href="/quote" className="btn-primary">
                Request a quote <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Talk to an
                engineer
              </a>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
        <div className="relative border-t border-white/10 bg-ink/60 backdrop-blur">
          <div className="container-x grid grid-cols-2 lg:grid-cols-4">
            {site.stats.map((s, i) => (
              <div
                key={s.label}
                className={`py-6 ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""} ${i % 2 ? "border-l border-white/10 pl-6 lg:pl-8" : ""}`}
              >
                <div className="font-display text-3xl font-black text-white sm:text-4xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-[12px] leading-snug text-steel-400">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANUFACTURERS */}
      <section className="bg-paper pt-16">
        <div className="container-x mb-8 flex items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-600">
            Genuine equipment from leading manufacturers
          </span>
          <Link
            href="/partners"
            className="hidden items-center gap-1 text-sm font-semibold sm:flex"
          >
            All partners <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <LogoMarquee kind="manufacturers" />
      </section>

      {/* SERVICES */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Seven disciplines. <br className="hidden sm:block" />
                One accountable partner.
              </>
            }
            intro="We bring power, electrical, mechanical, fleet and facility engineering under a single contract — so nothing falls between contractors."
            action={
              <Link href="/services" className="btn-ghost">
                All services <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="blueprint absolute inset-0" />
        <div className="container-x relative grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              dark
              eyebrow="Why Mokaliki"
              title="Built for sites where downtime costs money."
              intro="Banks, telecom operators, manufacturers and estates rely on us because we engineer for reliability first — and stay accountable long after commissioning."
            />
            <Reveal delay={0.1}>
              <EngineeringVisual
                variant={0}
                label="Power plant room · Lagos"
                className="mt-12 aspect-[4/3] w-full border border-white/10"
              />
            </Reveal>
          </div>
          <div className="grid content-start gap-px self-center bg-white/10 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08} className="h-full">
                <div className="h-full bg-ink p-8">
                  <p.icon className="h-8 w-8 text-amber" strokeWidth={1.5} />
                  <h3 className="mt-6 text-lg font-bold">{p.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-steel-400">
                    {p.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we work"
            title="A disciplined, four-stage delivery."
          />
          <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {process.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.1}>
                <li className="relative lg:pr-8">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink font-mono text-sm font-medium">
                      0{i + 1}
                    </span>
                    {i < process.length - 1 && (
                      <span className="hidden h-px flex-1 bg-ink/20 lg:block" />
                    )}
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{p.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-steel-600">
                    {p.d}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="border-t border-ink/10 bg-paper-2 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Industries"
            title="Trusted across Nigeria's critical sectors."
            action={
              <Link href="/industries" className="btn-ghost">
                All industries <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-14 grid grid-cols-2 gap-px bg-ink/10 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.title} delay={(i % 4) * 0.06} className="h-full">
                <div className="group h-full bg-paper-2 p-6 transition-colors duration-300 hover:bg-white sm:p-8">
                  <Icon name={ind.icon} className="h-7 w-7 text-amber" />
                  <h3 className="mt-5 text-base font-bold sm:text-lg">
                    {ind.title}
                  </h3>
                  <p className="mt-2 hidden text-sm leading-relaxed text-steel-600 sm:block">
                    {ind.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Selected work"
            title="Recent projects."
            action={
              <Link href="/projects" className="btn-ghost">
                View all projects <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <article className="group">
                  <div className="overflow-hidden">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.image}
                        alt={p.title}
                        className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <EngineeringVisual
                        variant={i + 1}
                        label={p.service}
                        className="aspect-[4/3] w-full transition duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="mt-5 flex gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-steel-600">
                    <span>{p.location}</span>
                    <span className="text-amber">/</span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-steel-600">
                    {p.summary}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="bg-paper pb-24">
        <div className="container-x mb-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-600">
            Organisations served across the group
          </span>
        </div>
        <LogoMarquee kind="clients" />
      </section>

      <CTABand />
    </>
  );
}
