import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, Faq, JsonLd, PageHero, SectionHead } from "@/components/Blocks";
import { Arrow, Check } from "@/components/Icons";
import { keyholeExplained, procedurePages, surgeon } from "@/lib/pages";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => procedurePages.map((p) => ({ slug: p.path }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return procedurePages.find((p) => p.path === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  if (!p) return {};
  return { title: p.metaTitle, description: p.metaDescription, alternates: { canonical: `/procedures/${p.path}/` } };
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((x) => <li key={x} className="flex gap-3"><Check className="mt-0.5 size-5 flex-none text-brand" />{x}</li>)}
    </ul>
  );
}

export default async function Page({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  const url = `${site.url}/procedures/${p.path}/`;
  const others = procedurePages.filter((x) => x.path !== p.path);
  const reviewedText = p.reviewed && new Date(`${p.reviewed}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": url,
        url,
        name: p.metaTitle,
        description: p.metaDescription,
        inLanguage: "en-IN",
        publisher: { "@id": `${site.url}/#clinic` },
        ...(p.reviewed && { lastReviewed: p.reviewed, reviewedBy: { "@id": `${site.url}${surgeon.path}#person` } }),
        about: { "@type": "MedicalProcedure", name: p.schemaName, bodyLocation: p.schemaBody, procedureType: "https://schema.org/SurgicalProcedure" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [["Home", `${site.url}/`], ["Procedures", `${site.url}/procedures/`], [p.crumb, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
    ],
  };

  return (
    <>
      <PageHero parent={{ href: "/procedures/", label: "Procedures" }} crumb={p.crumb} eyebrow="Procedures" title={p.h1} lead={p.lead} image={p.image} alt={p.alt} panel={p.imagePanel} note={p.imageNote} />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <h2 className="h2">{p.condition.title}</h2>
            <div className="mt-6 space-y-4 text-[18px] leading-relaxed text-mute">{p.condition.paras.map((x) => <p key={x}>{x}</p>)}</div>
          </div>
          <div className="self-start rounded-3xl bg-blush p-8">
            <h3 className="h3 mb-5">Common symptoms</h3>
            <List items={p.condition.symptoms} />
            <p className="mt-6 border-t border-line pt-5 text-[16px] font-semibold leading-relaxed">{p.condition.note}</p>
          </div>
        </div>
      </section>

      <section className="section bg-leaf">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">{p.when.title}</h2>
            <p className="lead mt-5">{p.when.intro}</p>
          </div>
          <div>
            <List items={p.when.points} />
            <p className="mt-6 border-t border-ink/15 pt-6 text-mute">{p.when.after}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHead title={p.options.title} lead={p.options.lead} />
          <div className="grid gap-5 md:grid-cols-2">
            {p.options.items.map((o) => (
              <div key={o.t} className="rounded-3xl border border-line p-7 md:p-8 md:last:odd:col-span-2"><h3 className="h3">{o.t}</h3><p className="mt-3 leading-relaxed text-mute">{o.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-blush">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="parallax aspect-[4/3] rounded-3xl"><img src={p.approach.image} alt={p.approach.alt} loading="lazy" /></div>
          <div>
            <h2 className="h2">{p.approach.title}</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-mute"><p>{p.explain ?? keyholeExplained}</p>{p.approach.paras.map((x) => <p key={x}>{x}</p>)}</div>
            <h3 className="h3 mt-8">When keyhole surgery may not be suitable</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-mute marker:text-brand">{p.approach.notFor.map((x) => <li key={x}>{x}</li>)}</ul>
            {!p.explain && <Link href="/keyhole-heart-surgery/" className="mt-7 inline-flex items-center gap-2 font-display font-bold text-brand-dark hover:underline">More about keyhole heart surgery <Arrow /></Link>}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">{p.risks.title}</h2>
            <p className="lead mt-5">{p.risks.intro}</p>
          </div>
          <div>
            <ul className="list-disc space-y-2.5 pl-5 marker:text-brand">{p.risks.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="mt-6 border-t border-line pt-6 text-mute">{p.risks.after}</p>
          </div>
        </div>
      </section>

      <section className="section bg-blush">
        <div className="container-x">
          <SectionHead title={p.recovery.title} lead={p.recovery.after} />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {p.recovery.steps.map((s) => <li key={s.t} className="rounded-3xl bg-white p-7"><h3 className="h3">{s.t}</h3><p className="mt-3 text-[16px] leading-relaxed text-mute">{s.d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">What affects the cost</h2>
            <p className="lead mt-5">We give you a written cost estimate after reviewing your reports, before you decide. The surgery package usually covers 7 to 8 days in hospital, including intensive care (ICU), the high-dependency unit (HDU) and the ward. Your estimate will show the number of days, and the cost of any extra days.</p>
          </div>
          <List items={p.cost} />
        </div>
      </section>

      <section className="section bg-blush">
        <div className="container-x grid gap-12 lg:grid-cols-[4fr_8fr]">
          <SectionHead title="Questions patients ask" />
          <Faq items={p.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h3">Your surgeon</h2>
            <p className="mt-3 text-mute">Consultations are with <Link href={surgeon.path} className="font-semibold text-brand-dark underline">{surgeon.name}</Link>, {surgeon.degrees}, consultant cardiac surgeon ({surgeon.registration}).</p>
            <h2 className="h3 mt-8">Other procedures</h2>
            <ul className="mt-3 space-y-2">
              {others.map((o) => <li key={o.path}><Link href={`/procedures/${o.path}/`} className="font-semibold text-brand-dark hover:underline">{o.crumb}</Link></li>)}
              <li><Link href="/procedures/" className="font-semibold text-brand-dark hover:underline">All procedures</Link></li>
            </ul>
          </div>
          <div className="text-[15px] text-mute">
            <h2 className="h3 text-ink">Sources</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">{p.sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener" className="underline hover:text-brand-dark">{s.label}</a></li>)}</ul>
            {reviewedText && <p className="mt-5">Medically reviewed by {surgeon.name} on {reviewedText}.</p>}
            <p className="mt-5">This page gives general information. It does not replace advice from a doctor who has examined you.</p>
          </div>
        </div>
      </section>

      <CtaBand title="Talk through your reports with us" text="Book a consultation at the Hiyaa clinic, or send your scans and reports on WhatsApp." />
      <JsonLd data={ld} />
    </>
  );
}
