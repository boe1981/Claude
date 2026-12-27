import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead } from "@/components/Blocks";
import { Arrow } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cardiac Surgery Workshops and Training",
  description: "Endoscopic mitral valve workshops, robotic surgery masterclasses, dry-lab and wet-lab courses, observerships and fellowships at Hiyaa Heart Foundation, Kolkata.",
  alternates: { canonical: "/training/" },
};

const programs = [
  ["Endoscopic mitral valve workshops", "Step-by-step training in totally endoscopic mitral valve repair and replacement, from set-up to closure."],
  ["Robotic surgery masterclasses", "Focused sessions on robotic cardiac techniques, team set-up and patient selection."],
  ["Dry-lab and wet-lab courses", "Hands-on practice on simulators and tissue models to build skills before operating on patients."],
  ["Observership and fellowship modules", "Time with the team in theatre and clinic for surgeons building a minimally invasive programme."],
];

export default function Page() {
  return (
    <>
      <PageHero crumb="Training" eyebrow="Academics and training" title="Training the next generation of cardiac surgeons" lead="Hiyaa runs regular hands-on programmes in minimally invasive and robotic cardiac surgery with the ECS Club and visiting faculty." image="/images/surgical-training.webp" alt="Surgical team training together in an operating theatre" />
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Programmes" title="Learn by doing, alongside an experienced team" />
          <div className="grid gap-5 md:grid-cols-2">
            {programs.map(([t, d]) => (
              <article key={t} className="rounded-3xl border border-line p-8">
                <h3 className="h3">{t}</h3>
                <p className="mt-3 text-mute">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-wine text-white">
        <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="h2">Join our next workshop</h2>
            <p className="mt-4 text-[18px] text-white/80">Workshop dates are announced to registered surgeons first. Tell us about your experience and we will let you know when the next course opens.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact/#book" className="btn btn-light">Register interest <Arrow /></Link>
            <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-outline text-white">WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
