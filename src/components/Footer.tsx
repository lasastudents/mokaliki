import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { nav, services, site, whatsappLink } from "@/lib/content";

export function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="relative bg-ink text-steel-300">
      <div className="hazard h-1.5 w-full opacity-90" />
      <div className="blueprint">
        <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="h-10 w-auto" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-steel-400">{site.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-steel-300 transition hover:border-amber hover:text-white"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white">Company</h3>
            <ul className="mt-5 space-y-3 text-[14px]">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-white">{n.label}</Link>
                </li>
              ))}
              <li><Link href="/quote" className="hover:text-white">Request a quote</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white">Services</h3>
            <ul className="mt-5 space-y-3 text-[14px]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-white">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white">Contact</h3>
            <ul className="mt-5 space-y-4 text-[14px]">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" />{site.address}</li>
              <li><a href={`tel:${site.phoneHref}`} className="flex gap-3 hover:text-white"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber" />{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`} className="flex gap-3 hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber" />{site.email}</a></li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-white hover:text-amber">
                  Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
                </a>
              </li>
            </ul>
            <div className="mt-8 border-l-2 border-amber pl-4 text-[13px] leading-relaxed text-steel-400">
              Associated company:{" "}
              <a href={site.associate.url} target="_blank" rel="noopener noreferrer" className="font-medium text-white hover:text-amber">
                {site.associate.name}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container-x flex flex-col gap-3 py-6 text-[12px] text-steel-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© {2026} {site.legalName}. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white">Terms of Use</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
