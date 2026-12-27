import type { Metadata } from "next";
import { CtaBand, Faq, PageHero, SectionHead } from "@/components/Blocks";
import { Check } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Your Journey: Before and After Keyhole Heart Surgery",
  description: "What to expect from consultation to recovery with keyhole heart surgery at Hiyaa Heart Foundation, Kolkata, and what to bring to your first appointment.",
  alternates: { canonical: "/your-journey/" },
};

const stages = [
  { img: "/images/heart-consultation.webp", alt: "Doctor explaining a heart model to a patient", t: "Consultation at the Hiyaa clinic", d: "We review your symptoms, echo, angiography and other reports, examine you and explain your options. If surgery is advised, we plan the approach and answer every question you and your family have.", pts: ["Report and scan review", "TEE or further tests if needed", "Written surgical plan and cost estimate"] },
  { img: "/images/keyhole-surgery-team.webp", alt: "Surgical team performing keyhole heart surgery", t: "Keyhole surgery", d: "Your operation takes place at our partner hospital in Kolkata, with Dr Sardar and the same dedicated team.", pts: ["Admission and pre-operative checks", "Keyhole or robotic operation", "Intensive care monitoring after surgery"] },
  { img: "/images/post-surgery-care.webp", alt: "Doctor reassuring a patient recovering in a hospital bed", t: "Recovery and follow-up", d: "With smaller incisions most patients sit up, walk and go home sooner than after open surgery. We stay with you through rehabilitation and long-term follow-up.", pts: ["Early mobilisation and physiotherapy", "Discharge advice and medicines", "Follow-up visits at the Hiyaa clinic"] },
];

const bring = ["Echocardiogram (echo) report", "Angiography report or CD, if done", "CT scan or other imaging", "Recent blood test results", "A list of all current medicines", "Discharge summaries from past hospital stays"];

export default function Page() {
  return (
    <>
      <PageHero crumb="Your journey" eyebrow="Patient care" title="Your journey to recovery" lead="From your first consultation to your follow-up visits, one team looks after you at every step." image="/images/heart-consultation.webp" alt="Cardiologist explaining the anatomy of the heart with a model" />
      <section className="section">
        <div className="container-x space-y-20">
          {stages.map((s, i) => (
            <div key={s.t} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <img src={s.img} alt={s.alt} className={`aspect-[4/3] w-full rounded-3xl object-cover ${i % 2 ? "lg:order-2" : ""}`} loading="lazy" />
              <div>
                <p className="eyebrow">Step {i + 1}</p>
                <h2 className="h2">{s.t}</h2>
                <p className="lead mt-5">{s.d}</p>
                <ul className="mt-6 space-y-3">{s.pts.map((p) => <li key={p} className="flex gap-3"><Check className="mt-0.5 size-5 flex-none text-brand" />{p}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section bg-wine text-white">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <SectionHead light eyebrow="Before you visit" title="What to bring to your first consultation" lead="Bringing these helps us give you a clear answer at your first visit." />
          <ul className="grid content-start gap-3 sm:grid-cols-2">
            {bring.map((b) => <li key={b} className="flex gap-3 rounded-2xl bg-wine-2 p-5"><Check className="mt-0.5 size-5 flex-none text-brand-light" />{b}</li>)}
          </ul>
        </div>
      </section>
      <section className="section bg-blush">
        <div className="container-x grid gap-12 lg:grid-cols-[4fr_8fr]">
          <div>
            <SectionHead eyebrow="Patient stories" title="In our patients’ words" />
            <p className="rounded-2xl border-2 border-dashed border-line bg-white p-6 text-[15px] text-mute">Real patient stories will be published here, each shared with the patient’s written consent.</p>
          </div>
          <Faq />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
