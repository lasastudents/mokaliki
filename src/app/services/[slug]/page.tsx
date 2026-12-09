import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CTABand, EngineeringVisual, LogoMarquee, PageHero } from "@/components/blocks";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { getService, services, whatsappLink } from "@/lib/content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.title, description: s.summary, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const idx = services.findIndex((s) => s.slug === slug);
  const next = services[(idx + 1) % services.length];

  return (
    <>
      <PageHero
        index={String(idx + 1).padStart(2, "0")}
        eyebrow="Service"
        title={service.title}
        intro={service.summary}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href={`/quote?service=${service.slug}`} className="btn-primary">
            Request a quote <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a href={whatsappLink(`Hello Mokaliki, I'd like to discuss ${service.title}.`)} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark">
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Discuss on WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link href="/services" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-steel-600 hover:text-ink">
              <ArrowLeft className="h-3.5 w-3.5" /> All services
            </Link>
            <Reveal>
              <p className="mt-8 text-xl leading-relaxed text-steel-700 sm:text-2xl">{service.description}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-14 font-mono text-[11px] uppercase tracking-[0.18em] text-steel-600">Scope of service</h2>
              <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-4 py-5 text-lg font-medium">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-amber text-white">
                      <Check className="h-4 w-4" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="relative">
                  <EngineeringVisual variant={idx} label={service.title} className="aspect-square w-full" />
                  <span className="absolute -right-3 -top-3 flex h-16 w-16 items-center justify-center bg-amber text-white">
                    <Icon name={service.icon} className="h-8 w-8" />
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-6 bg-ink p-8 text-white">
                  <h3 className="text-xl font-bold">Need this on your site?</h3>
                  <p className="mt-2 text-steel-400">Book a site survey. An engineer will assess your requirement and send a written proposal.</p>
                  <Link href={`/quote?service=${service.slug}`} className="btn-primary mt-6 w-full">
                    Book a site survey <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-24">
        <LogoMarquee kind="manufacturers" />
        <div className="container-x mt-16">
          <Link href={`/services/${next.slug}`} className="group flex items-center justify-between border-b-2 border-ink pb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-600">Next service</span>
              <div className="mt-2 font-display text-2xl font-extrabold sm:text-4xl">{next.title}</div>
            </div>
            <ArrowRight className="h-8 w-8 transition-transform duration-300 group-hover:translate-x-2" />
          </Link>
        </div>
      </section>

      <CTABand />
    </>
  );
}
