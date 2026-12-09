import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { services, site, whatsappLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Mokaliki in Lagos by phone, email or WhatsApp for maintenance and engineering services across Nigeria.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    { icon: Phone, label: "Call", value: site.phone, href: `tel:${site.phoneHref}` },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Office", value: site.address },
    { icon: Clock, label: "Hours", value: site.hours },
  ];
  return (
    <>
      <PageHero
        index="07"
        eyebrow="Contact"
        title={<>Let&apos;s talk <span className="text-amber">engineering.</span></>}
        intro="Questions, existing contracts, partnerships or careers — reach the right person quickly."
      />
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="space-y-4 lg:col-span-4">
            <Reveal>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 bg-[#25D366] p-6 text-white transition hover:brightness-95"
              >
                <WhatsAppIcon className="h-10 w-10 shrink-0" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/80">Fastest response</div>
                  <div className="mt-1 text-lg font-bold">Chat on WhatsApp</div>
                </div>
              </a>
            </Reveal>
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={0.05 * (i + 1)}>
                <div className="flex gap-5 border border-ink/10 bg-white p-6">
                  <c.icon className="mt-0.5 h-5 w-5 shrink-0 text-amber" strokeWidth={1.5} />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel-400">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className="mt-1 block font-semibold hover:text-amber">{c.value}</a>
                    ) : (
                      <div className="mt-1 font-semibold">{c.value}</div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </aside>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <EnquiryForm type="contact" services={services.map(({ slug, title }) => ({ slug, title }))} whatsapp={site.whatsapp} />
            </Reveal>
          </div>
        </div>
      </section>
      <section className="h-[380px] w-full bg-steel-200">
        <iframe
          title="Mokaliki location map"
          src="https://www.google.com/maps?q=Lagos,Nigeria&output=embed"
          className="h-full w-full grayscale"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
