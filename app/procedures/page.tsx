import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/Blocks";
import { procedurePages } from "@/lib/pages";
import { procedures } from "@/lib/site";

export const metadata: Metadata = {
  title: "Keyhole Heart Surgery Procedures in Kolkata",
  description: "Keyhole mitral and aortic valve surgery, keyhole bypass surgery, tricuspid repair, ASD closure, HOCM and myxoma surgery, and keyhole chest surgery in Kolkata.",
  alternates: { canonical: "/procedures/" },
};

export default function Page() {
  const ld = { "@context": "https://schema.org", "@graph": procedures.map((p) => ({ "@type": "MedicalProcedure", name: p.name, description: p.short, procedureType: "https://schema.org/SurgicalProcedure", howPerformed: p.keyhole })) };
  return (
    <>
      <PageHero crumb="Procedures" eyebrow="What we treat" title="Keyhole heart and chest operations" lead="Each of these operations can be performed by keyhole surgery, through small cuts between the ribs." image="/images/keyhole-hands-wide.webp" alt="Surgeons working with a camera and slim instruments" />
      <section className="section">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[3fr_9fr]">
          <nav aria-label="Procedures" className="min-w-0 lg:sticky lg:top-32 lg:self-start">
            <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
              {procedures.map((p) => <li key={p.slug} className="flex-none"><a href={`#${p.slug}`} className="block rounded-xl px-4 py-2.5 text-[15px] font-semibold text-mute hover:bg-blush hover:text-brand">{p.name}</a></li>)}
            </ul>
          </nav>
          <div className="min-w-0 space-y-6">
            {procedures.map((p, i) => (
              <article key={p.slug} id={p.slug} className="scroll-mt-32 rounded-3xl border border-line p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-[14px] font-bold text-brand">Procedure {i + 1} of {procedures.length}</span>
                  <span className="rounded-full bg-blush px-3 py-1 text-[13px] font-semibold text-brand">Keyhole surgery</span>
                </div>
                <h2 className="mt-4 font-display text-[28px] font-extrabold leading-tight md:text-[32px]">{p.name}</h2>
                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  <div><h3 className="font-display text-[16px] font-bold">The condition</h3><p className="mt-2 leading-relaxed text-mute">{p.what}</p></div>
                  <div><h3 className="font-display text-[16px] font-bold">The keyhole approach</h3><p className="mt-2 leading-relaxed text-mute">{p.keyhole}</p></div>
                </div>
                <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                  {procedurePages.filter((x) => x.slug === p.slug).map((x) => <Link key={x.path} href={`/procedures/${x.path}/`} className="inline-flex font-display font-bold text-brand hover:underline">Read about {x.crumb.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}</Link>)}
                  <Link href="/contact/#book" className="inline-flex font-display font-bold text-brand hover:underline">Ask about {p.name.split(" (")[0].replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Not sure which procedure you need?" text="Send us your echo or angiography report on WhatsApp, or book a consultation, and we will explain your options." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
