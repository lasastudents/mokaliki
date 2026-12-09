import type { Metadata } from "next";
import { ClipboardCheck, FileText, HardHat } from "lucide-react";
import { PageHero } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { services, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Request a quotation for generators, electrical, solar, mechanical, fleet or facility maintenance. An engineer will respond within one business day.",
  alternates: { canonical: "/quote" },
};

const steps = [
  { icon: FileText, t: "Send your requirement", d: "Share what you need — the more detail, the faster we can scope it." },
  { icon: HardHat, t: "Engineer review & site survey", d: "We call to clarify and, where needed, schedule a site survey." },
  { icon: ClipboardCheck, t: "Written proposal", d: "Receive a clear scope, OEM specification, timeline and quotation." },
];

export default function QuotePage() {
  return (
    <>
      <PageHero
        index="06"
        eyebrow="Request a quote"
        title={<>Tell us what your site <span className="text-amber">needs.</span></>}
        intro="Free, no-obligation quotations. An engineer will respond within one business day."
      />
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Reveal>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-600">What happens next</h2>
              <ol className="mt-6 space-y-8">
                {steps.map((s, i) => (
                  <li key={s.t} className="flex gap-5">
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center bg-ink text-amber">
                      <s.icon className="h-5 w-5" strokeWidth={1.5} />
                      <span className="absolute -right-2 -top-2 bg-amber px-1.5 font-mono text-[10px] text-white">{i + 1}</span>
                    </span>
                    <div>
                      <h3 className="font-bold">{s.t}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-steel-600">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-10 border-l-2 border-amber bg-white p-6">
                <p className="font-bold">Emergency breakdown?</p>
                <p className="mt-1 text-[15px] text-steel-600">
                  Skip the form — call <a className="font-semibold text-ink underline" href={`tel:${site.phoneHref}`}>{site.phone}</a> or message us on WhatsApp.
                </p>
              </div>
            </Reveal>
          </aside>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <EnquiryForm type="quote" services={services.map(({ slug, title }) => ({ slug, title }))} whatsapp={site.whatsapp} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
