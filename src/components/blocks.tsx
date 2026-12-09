import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Icon } from "./Icon";
import { WhatsAppIcon } from "./WhatsAppButton";
import { clients, manufacturers, whatsappLink, type Service } from "@/lib/content";

export function PageHero({
  eyebrow,
  title,
  intro,
  index,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  index?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-40 text-white sm:pb-28 sm:pt-48">
      <div className="blueprint absolute inset-0" />
      <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-amber/15 blur-[140px]" />
      {index && (
        <span className="pointer-events-none absolute -bottom-10 right-4 select-none font-display text-[180px] font-black leading-none text-white/[0.035] sm:text-[280px]">
          {index}
        </span>
      )}
      <div className="container-x relative">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-steel-300">{intro}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.24}>{children}</Reveal>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  dark?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <Reveal className="max-w-2xl">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className={`mt-5 text-3xl font-extrabold leading-[1.05] sm:text-5xl ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
        {intro && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-steel-300" : "text-steel-600"}`}>{intro}</p>}
      </Reveal>
      {action && <Reveal delay={0.1}>{action}</Reveal>}
    </div>
  );
}

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <Link
        href={`/services/${service.slug}`}
        className="group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-ink hover:shadow-[0_30px_60px_-30px_rgb(11_15_20/0.45)]"
      >
        <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-amber transition-transform duration-500 group-hover:scale-x-100" />
        <div className="flex items-start justify-between">
          <span className="flex h-14 w-14 items-center justify-center bg-ink text-amber transition-colors duration-500 group-hover:bg-amber group-hover:text-white">
            <Icon name={service.icon} className="h-7 w-7" />
          </span>
          <span className="font-mono text-xs text-steel-400">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="mt-8 text-xl font-bold leading-snug">{service.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-steel-600">{service.summary}</p>
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink">
          Explore service
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
      </Link>
    </Reveal>
  );
}

function LogoTile({ name, sub, logo }: { name: string; sub?: string; logo?: string }) {
  return (
    <div className="flex h-24 min-w-[200px] flex-col items-center justify-center border-r border-ink/10 px-8 text-center">
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo} alt={name} loading="lazy" className="max-h-12 max-w-[150px] object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
      ) : (
        <>
          <span className="font-display text-lg font-extrabold uppercase tracking-tight text-steel-700">{name}</span>
          {sub && <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-steel-400">{sub}</span>}
        </>
      )}
    </div>
  );
}

export function LogoMarquee({ kind }: { kind: "manufacturers" | "clients" }) {
  const items =
    kind === "manufacturers"
      ? manufacturers.map((m) => ({ name: m.name, sub: m.note, logo: m.logo }))
      : clients.map((c) => ({ name: c.name, sub: c.sector, logo: c.logo }));
  const loop = [...items, ...items];
  return (
    <div className="group relative overflow-hidden border-y border-ink/10 bg-white [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {loop.map((it, i) => (
          <LogoTile key={i} {...it} />
        ))}
      </div>
    </div>
  );
}

export function LogoGrid({ kind }: { kind: "manufacturers" | "clients" }) {
  const items =
    kind === "manufacturers"
      ? manufacturers.map((m) => ({ name: m.name, sub: m.note, logo: m.logo }))
      : clients.map((c) => ({ name: c.name, sub: c.sector, logo: c.logo }));
  return (
    <div className="grid grid-cols-2 border-l border-t border-ink/10 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((it, i) => (
        <Reveal key={it.name} delay={(i % 4) * 0.05}>
          <div className="group flex h-40 flex-col items-center justify-center border-b border-r border-ink/10 bg-white p-6 text-center transition-colors duration-300 hover:bg-ink">
            {it.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={it.logo} alt={it.name} loading="lazy" className="max-h-14 max-w-[160px] object-contain" />
            ) : (
              <span className="font-display text-xl font-extrabold uppercase tracking-tight text-steel-800 transition-colors group-hover:text-white">
                {it.name}
              </span>
            )}
            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-steel-400 group-hover:text-amber">{it.sub}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function CTABand({
  title = "Have equipment that can't afford to fail?",
  text = "Tell us about your site. An engineer will review your requirement and respond with next steps — usually within one business day.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-amber text-white">
      <div className="absolute inset-0 opacity-[0.12] [background-image:repeating-linear-gradient(-45deg,#000_0_1px,transparent_1px_14px)]" />
      <div className="container-x relative flex flex-col gap-10 py-20 lg:flex-row lg:items-center lg:justify-between">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-extrabold leading-[1.05] sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg text-white/85">{text}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-3 sm:flex-row">
          <Link href="/quote" className="btn bg-ink text-white hover:bg-steel-800">
            Request a quote <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn border border-white/50 text-white hover:bg-white hover:text-ink">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp an engineer
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/** Abstract engineering visual used where project photography will go. */
export function EngineeringVisual({ label, variant = 0, className = "" }: { label?: string; variant?: number; className?: string }) {
  const v = variant % 4;
  return (
    <div className={`relative overflow-hidden bg-steel-900 ${className}`}>
      <div className="blueprint absolute inset-0" />
      <div className={`absolute h-72 w-72 rounded-full bg-amber/25 blur-[90px] ${["-left-10 -top-10", "-right-10 top-1/3", "left-1/3 -bottom-20", "-right-16 -top-16"][v]}`} />
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <g fill="none" stroke="rgb(255 255 255 / 0.22)" strokeWidth="1">
          {v === 0 && (
            <>
              <rect x="110" y="90" width="180" height="120" />
              <rect x="125" y="105" width="60" height="90" />
              <rect x="200" y="105" width="75" height="40" />
              <circle cx="237" cy="175" r="18" />
              <path d="M60 210h280M200 125h75" />
            </>
          )}
          {v === 1 && (
            <>
              <path d="M40 220 L200 60 L360 220" />
              <path d="M90 220 L200 110 L310 220" />
              {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={70 + i * 45} y="230" width="35" height="22" />)}
            </>
          )}
          {v === 2 && (
            <>
              <circle cx="200" cy="150" r="80" />
              <circle cx="200" cy="150" r="50" />
              <circle cx="200" cy="150" r="12" />
              {Array.from({ length: 12 }).map((_, i) => {
                const a = (i / 12) * Math.PI * 2;
                return <line key={i} x1={200 + Math.cos(a) * 50} y1={150 + Math.sin(a) * 50} x2={200 + Math.cos(a) * 80} y2={150 + Math.sin(a) * 80} />;
              })}
            </>
          )}
          {v === 3 && (
            <>
              <path d="M40 150h80l20-50 30 100 30-120 30 140 20-70h110" />
              <rect x="40" y="60" width="320" height="180" />
            </>
          )}
        </g>
        <g stroke="#f26b1d" strokeWidth="1.5" fill="none">
          <path d="M20 20h24M20 20v24M380 280h-24M380 280v-24" />
        </g>
      </svg>
      {label && (
        <span className="absolute bottom-4 left-4 bg-ink/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-steel-300 backdrop-blur">
          {label}
        </span>
      )}
    </div>
  );
}
