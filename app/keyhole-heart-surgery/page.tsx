import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead } from "@/components/Blocks";
import { Check } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Robotic and Endoscopic Keyhole Heart Surgery",
  description: "How robotic and endoscopic keyhole heart surgery works: 2–3 cm incisions between the ribs, a 3-D camera and precise instruments, with no need to split the breastbone.",
  alternates: { canonical: "/keyhole-heart-surgery/" },
};

const compare = [
  ["Access to the heart", "Breastbone split from top to bottom", "Small openings between the ribs"],
  ["Incision", "A long cut down the centre of the chest", "Usually 2–3 cm, often on the right side"],
  ["View", "Direct view with the chest open", "Magnified, high-definition 3-D camera view"],
  ["Bone healing", "Breastbone has to knit back together", "Breastbone is left intact"],
];

const tech = [
  ["/images/robotic-surgery-system.webp", "Robotic surgical system in an operating theatre", "Robotic assistance", "The surgeon sits at a console and controls robotic arms that hold the instruments inside the chest. The system filters out hand tremor and scales movements down, so very fine stitches can be placed in a small space."],
  ["/images/echocardiography.webp", "Echocardiography machine being used to scan the heart", "Imaging and TEE", "Transoesophageal echocardiography (TEE) during the operation lets the team check the repair in real time, before you leave the operating theatre. It is led by our specialist cardiac anaesthesiologist."],
  ["/images/surgical-training.webp", "Surgical team training together", "Simulation and training", "Our dry-lab and wet-lab modules let surgeons and teams practise endoscopic and robotic techniques before using them on patients."],
];

export default function Page() {
  return (
    <>
      <PageHero crumb="Keyhole heart surgery" eyebrow="Our approach" title="Robotic and endoscopic keyhole heart surgery" lead="One approach, two levels of technology. Both reach the heart through small openings between the ribs, so you heal faster with a smaller scar." image="/images/keyhole-surgery-team.webp" alt="Surgical team performing a minimally invasive heart operation" />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="prose-hiyaa">
            <p className="eyebrow">What it is</p>
            <h2 className="h2 mb-6">Surgery without opening the chest</h2>
            <p className="lead">In conventional heart surgery the breastbone is split so the surgeon can see and reach the heart. In keyhole surgery, also called minimally invasive cardiac surgery, the surgeon works through small openings between the ribs instead.</p>
            <p className="text-mute">A high-definition camera passed through one opening shows the inside of the heart magnified on a screen. Long, slim instruments passed through the other openings do the repair. Patients are supported by the heart-lung machine during the operation, exactly as in open surgery.</p>
          </div>
          <div className="grid gap-5">
            <div className="rounded-3xl bg-blush p-8">
              <h3 className="h3">Endoscopic surgery</h3>
              <p className="mt-3 text-mute">The surgeon holds the long instruments directly and operates while watching the 3-D camera view. This suits most valve repairs and replacements and closure of holes in the heart.</p>
            </div>
            <div className="rounded-3xl bg-brand p-8 text-white">
              <h3 className="h3">Robotic-assisted surgery</h3>
              <p className="mt-3 text-white/85">The instruments are held by robotic arms, controlled by the surgeon from a console beside the patient. It adds wrist-like movement and tremor-free precision for the most delicate work, such as totally endoscopic bypass.</p>
            </div>
            <p className="rounded-3xl border border-line p-6 font-display text-[19px] font-semibold">Every robotic heart operation is endoscopic, but not every endoscopic operation needs a robot. Your surgeon chooses the right level for your heart.</p>
          </div>
        </div>
      </section>

      <section className="section bg-blush">
        <div className="container-x">
          <SectionHead center eyebrow="At a glance" title="Open surgery and keyhole surgery compared" />
          <div className="grid gap-4 md:hidden">
            {compare.map(([k, a, b]) => (
              <div key={k} className="rounded-2xl bg-white p-5">
                <h3 className="font-display text-[17px] font-bold">{k}</h3>
                <p className="mt-3 text-[15px] text-mute"><span className="font-semibold text-ink">Open surgery: </span>{a}</p>
                <p className="mt-2 flex gap-2 text-[15px] font-semibold"><Check className="mt-0.5 size-5 flex-none text-brand" />{b}</p>
              </div>
            ))}
          </div>
          <div className="hidden overflow-hidden rounded-3xl bg-white md:block">
            <table className="w-full text-left"><thead><tr className="border-b border-line font-display text-[15px]"><th className="p-5 md:p-6"></th><th className="p-5 md:p-6 text-mute">Conventional open surgery</th><th className="p-5 md:p-6 text-brand">Keyhole surgery at Hiyaa</th></tr></thead>
              <tbody>
                {compare.map(([k, a, b]) => (
                  <tr key={k} className="border-b border-line last:border-0"><th className="p-5 md:p-6 font-display text-[16px]">{k}</th><td className="p-5 md:p-6 text-mute">{a}</td><td className="p-5 md:p-6 font-semibold"><span className="flex gap-2"><Check className="size-5 flex-none text-brand" />{b}</span></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Technology" title="The tools behind the precision" />
          <div className="grid gap-8 md:grid-cols-3">
            {tech.map(([img, alt, t, d]) => (
              <article key={t}>
                <img src={img} alt={alt} className="aspect-[4/3] w-full rounded-3xl object-cover" loading="lazy" />
                <h3 className="h3 mt-6">{t}</h3>
                <p className="mt-3 leading-relaxed text-mute">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-wine text-white">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <SectionHead light eyebrow="Is it right for me?" title="Suitability is decided case by case" />
          <div className="space-y-4 text-[17px] text-white/85">
            <p>Keyhole surgery is suitable for many, but not all, patients. Previous chest surgery, the shape of your chest, the condition of your blood vessels and the type of repair you need all play a part.</p>
            <p>At your consultation Dr Sardar reviews your echo, CT or angiography and explains the options openly, including when conventional surgery or a catheter-based procedure would be the better choice.</p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
