import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead } from "@/components/Blocks";
import Link from "next/link";
import { Arrow, Check } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Dr Sandip Sardar, Cardiac Surgeon, and Team",
  description: "Meet Dr Sandip Sardar, keyhole heart surgeon in Kolkata, cardiac anaesthesiologist Dr Monalisa Datta and the Hiyaa Heart Foundation team.",
  alternates: { canonical: "/team/" },
};

const support = [
  ["Perfusionists", "Run the heart-lung machine, set up for keyhole access."],
  ["Physician assistants", "Support the surgeon in theatre and look after you on the ward."],
  ["Anaesthesia technicians", "Prepare the specialised equipment and monitoring that keyhole surgery needs."],
  ["Simulation specialists", "Run the dry-lab and wet-lab training programmes."],
];

export default function Page() {
  return (
    <>
      <PageHero crumb="Our team" eyebrow="Our team" title="The people who make precision possible" lead="Keyhole heart surgery is a team effort. Surgeon, anaesthesiologist, perfusionist and nurses train together and work as one." image="/images/cardiac-surgery-team.webp" alt="Cardiac surgical team at work in an operating theatre" />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-blush lg:sticky lg:top-32 lg:self-start">
            <img src="/images/dr-sandip-sardar.webp" alt="Dr Sandip Sardar, cardiac surgeon, in theatre scrubs" width={900} height={1361} className="size-full object-cover object-top" loading="lazy" />
          </div>
          <div>
            <p className="eyebrow">Lead cardiac surgeon and founder</p>
            <h2 className="h2">Dr Sandip Sardar</h2>
            <p className="lead mt-5">Dr Sardar is a consultant cardiac surgeon in Kolkata whose practice focuses on keyhole heart surgery. He founded Hiyaa Heart Foundation to bring this care, and the training behind it, to patients and surgeons in Eastern India and beyond.</p>
            <h3 className="h3 mt-10">Experience and training</h3>
            <ul className="mt-4 space-y-3">
              {["Consultant Cardiac Surgeon, Kolkata", "Founder, Hiyaa Heart Foundation", "Robotic cardiac surgery training and observership, National University Hospital, Singapore", "Former faculty, Medica Superspecialty Hospital, Kolkata (2013–2020)"].map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-0.5 size-5 flex-none text-brand" />{x}</li>
              ))}
            </ul>
            <Link href="/team/dr-sandip-sardar/" className="mt-7 inline-flex items-center gap-2 font-display font-bold text-brand-dark hover:underline">Full profile <Arrow /></Link>
            <blockquote className="mt-10 rounded-3xl bg-sky p-7 font-display text-[19px] md:p-8 md:text-[22px] font-semibold leading-snug">“Through Hiyaa, we connect hearts with trust, and in the operating theatre we repair them with precision. Every heartbeat deserves technology and tenderness in equal measure.”</blockquote>
          </div>
        </div>
      </section>

      <section className="section bg-blush">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">Senior cardiac anaesthesiologist</p>
            <h2 className="h2">Dr Monalisa Datta</h2>
            <p className="lead mt-5">Dr Datta specialises in anaesthesia for keyhole heart surgery and in transoesophageal echocardiography (TEE), which lets the team check every repair before the operation ends.</p>
            <ul className="mt-6 space-y-3">
              {["Anaesthesia for keyhole heart surgery", "Perioperative TEE", "Leads the weekly “Heartlines” teaching sessions for anaesthesia training"].map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-0.5 size-5 flex-none text-brand" />{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Supporting team" title="Trained for keyhole heart surgery" />
            <div className="grid gap-4 sm:grid-cols-2">
              {support.map(([t, d]) => <div key={t} className="rounded-2xl bg-white p-6"><h3 className="font-display text-[18px] font-bold">{t}</h3><p className="mt-2 text-[15px] text-mute">{d}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x text-center">
          <p className="mx-auto max-w-3xl font-display text-[28px] font-bold leading-snug md:text-[36px]">“A perfect operation is the music of many hands moving as one.”</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
