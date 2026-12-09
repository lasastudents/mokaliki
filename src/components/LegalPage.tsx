import { legal } from "@/lib/content";

export function LegalPage({ title, sections }: { title: string; sections: { heading: string; body: string }[] }) {
  const date = new Date(legal.updated + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <>
      <section className="bg-ink pb-16 pt-40 text-white">
        <div className="container-x">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-5 text-4xl font-extrabold sm:text-6xl">{title}</h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-steel-400">Last updated {date}</p>
        </div>
      </section>
      <section className="bg-paper py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <nav aria-label="Sections" className="hidden lg:col-span-3 lg:block">
            <ol className="sticky top-28 space-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#s${i + 1}`} className="text-steel-600 hover:text-ink">{i + 1}. {s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="max-w-3xl lg:col-span-9">
            {sections.map((s, i) => (
              <section key={s.heading} id={`s${i + 1}`} className="scroll-mt-28 border-b border-ink/10 py-8 first:pt-0">
                <h2 className="text-2xl font-bold"><span className="mr-3 font-mono text-base text-amber">{String(i + 1).padStart(2, "0")}</span>{s.heading}</h2>
                <p className="mt-4 text-[17px] leading-relaxed text-steel-700">{s.body}</p>
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
