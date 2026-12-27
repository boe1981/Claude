import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead } from "@/components/Blocks";
import { WhatsApp } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "International Patients: Heart Surgery in India",
  description: "Advanced, affordable keyhole heart surgery in Kolkata for patients from abroad, with report review, cost estimates, visa and travel help, and video follow-up.",
  alternates: { canonical: "/international-patients/" },
};

const steps = [
  ["Send your reports", "Share your echo, angiography and other reports on WhatsApp or email."],
  ["Get a medical opinion and estimate", "Dr Sardar reviews your case and we send a treatment plan with a cost estimate."],
  ["Plan your travel", "We provide a letter for your medical visa and help with travel and accommodation."],
  ["Surgery in Kolkata", "Consultation at the Hiyaa clinic, then keyhole surgery and recovery."],
  ["Follow-up from home", "Video consultations with the team after you return home."],
];

export default function Page() {
  return (
    <>
      <PageHero crumb="International patients" eyebrow="International patients" title="World-class heart care with a personal touch" lead="Patients from Asia, Africa and the Middle East travel to Kolkata for advanced keyhole heart surgery at an affordable cost. We help at every step." image="/images/kolkata-howrah-bridge.webp" alt="Howrah Bridge over the Hooghly river in Kolkata at sunrise" />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <SectionHead eyebrow="How it works" title="Five steps from your first message to follow-up" />
            <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-wa"><WhatsApp /> Send your reports</a>
          </div>
          <ol className="relative space-y-8 border-l-2 border-line pl-10">
            {steps.map(([t, d], i) => (
              <li key={t} className="relative">
                <span className="absolute -left-[61px] grid size-10 place-items-center rounded-full bg-brand font-display font-extrabold text-white">{i + 1}</span>
                <h3 className="h3">{t}</h3>
                <p className="mt-2 text-mute">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section bg-blush">
        <div className="container-x">
          <SectionHead center eyebrow="We assist you with" title="Support before, during and after your stay" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[["Medical review", "Pre-travel evaluation of your reports and a cost estimate."], ["Visa and travel", "Medical visa invitation letter and travel planning."], ["Arrival and stay", "Airport pickup and help arranging accommodation nearby."], ["Language and follow-up", "Interpreter support and video follow-up after you go home."]].map(([t, d]) => (
              <div key={t} className="rounded-3xl bg-white p-7"><h3 className="h3">{t}</h3><p className="mt-3 text-[16px] text-mute">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Plan your treatment in Kolkata" text="Send your reports today for a medical opinion and cost estimate." />
    </>
  );
}
