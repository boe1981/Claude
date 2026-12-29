import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, JsonLd, PageHero, SectionHead } from "@/components/Blocks";
import { Arrow, Check, YouTube } from "@/components/Icons";
import { keyholeExplained, procedureHref, surgeon } from "@/lib/pages";
import { procedures, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dr Sandip Sardar, Cardiac Surgeon in Kolkata",
  description: "Dr Sandip Sardar is a consultant cardiac surgeon in Kolkata and founder of Hiyaa Heart Foundation, with a focus on keyhole heart surgery, including robotic surgery.",
  alternates: { canonical: surgeon.path },
};

const visit = [
  ["Before you come", "Collect your echo report, angiogram and recent blood tests, with a list of your medicines and any earlier discharge summaries."],
  ["At the consultation", "Dr Sardar goes through your symptoms and scans, examines you and explains the options, including those that do not need surgery."],
  ["Afterwards", "If surgery is advised, you receive a written plan and a cost estimate. You are free to take time or get a second opinion."],
];

const url = `${site.url}${surgeon.path}`;
const clinic = { "@id": `${site.url}/#clinic` };
const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": url,
      url,
      mainEntity: {
        "@type": "Person",
        "@id": `${url}#person`,
        name: surgeon.name,
        jobTitle: "Consultant Cardiac Surgeon",
        url,
        worksFor: clinic,
        sameAs: [site.youtube],
        knowsAbout: ["Mitral valve surgery", "Coronary artery bypass surgery", "Atrial septal defect closure", "Endoscopic cardiac surgery", "Robotic cardiac surgery"],
        ...(surgeon.languages.length > 0 && { knowsLanguage: surgeon.languages }),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [["Home", `${site.url}/`], ["Our team", `${site.url}/team/`], [surgeon.name, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
    },
  ],
};

function Facts({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="h3">{title}</h3>
      <ul className="mt-4 space-y-3">{items.map((x) => <li key={x} className="flex gap-3"><Check className="mt-0.5 size-5 flex-none text-brand" />{x}</li>)}</ul>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHero parent={{ href: "/team/", label: "Our team" }} crumb={surgeon.name} eyebrow={surgeon.role} title="Dr Sandip Sardar, cardiac surgeon in Kolkata" lead="Heart surgery for adults, with a focus on keyhole surgery through small cuts between the ribs." image="/images/cardiac-surgery-team.webp" alt="Cardiac surgical team at work in an operating theatre" />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">About Dr Sardar</h2>
            <div className="mt-6 space-y-4 text-[18px] leading-relaxed text-mute">
              <p>Dr Sardar is a consultant cardiac surgeon in Kolkata whose practice focuses on keyhole heart surgery for adults, across the full range of keyhole operations.</p>
              <p>{keyholeExplained}</p>
              <p>Dr Sardar founded Hiyaa Heart Foundation to bring this care, and the training behind it, to patients and surgeons in Eastern India and beyond. Teaching keyhole surgery to other surgeons is part of this work.</p>
              <p>Not every patient is suited to keyhole surgery. When conventional surgery, a catheter treatment or medicines would be safer, Dr Sardar will tell you so.</p>
            </div>
            <Link href="/training/" className="mt-7 inline-flex items-center gap-2 font-display font-bold text-brand-dark hover:underline">Training for surgeons <Arrow /></Link>
            <a href={site.youtube} target="_blank" rel="noopener" className="mt-4 flex w-fit items-center gap-2 font-display font-bold text-brand-dark hover:underline"><YouTube /> Dr Sardar’s videos on YouTube</a>
          </div>
          <div className="space-y-10 self-start rounded-3xl bg-blush p-8 md:p-10">
            <Facts title="Qualifications" items={surgeon.qualifications} />
            <Facts title="Medical registration" items={surgeon.registration ? [surgeon.registration] : []} />
            <Facts title="Experience and training" items={surgeon.experience} />
            <Facts title="Languages" items={surgeon.languages} />
          </div>
        </div>
      </section>

      <section className="section bg-blush">
        <div className="container-x">
          <SectionHead title="Operations performed" lead="Each can be done through a keyhole approach in suitable patients." />
          <ul className="grid gap-4 sm:grid-cols-2">
            {procedures.map((p) => (
              <li key={p.slug}><Link href={procedureHref(p.slug)} className="flex h-full items-center justify-between gap-4 rounded-2xl bg-white p-6 font-display text-[18px] font-bold hover:text-brand-dark">{p.name}<Arrow className="size-5 flex-none text-brand" /></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHead title="What to expect at your consultation" lead={`Consultations are at the Hiyaa clinic, ${site.clinic.street}, ${site.clinic.locality}, ${site.clinic.city}. Clinic hours are ${site.hours}. Please book before you travel.`} />
          <div className="grid gap-5 md:grid-cols-3">
            {visit.map(([t, d]) => <div key={t} className="rounded-3xl border border-line p-7 md:p-8"><h3 className="h3">{t}</h3><p className="mt-3 leading-relaxed text-mute">{d}</p></div>)}
          </div>
        </div>
      </section>

      <CtaBand title="Book a consultation with Dr Sardar" text="Bring your reports to the clinic, or send them first on WhatsApp." />
      <JsonLd data={ld} />
    </>
  );
}
