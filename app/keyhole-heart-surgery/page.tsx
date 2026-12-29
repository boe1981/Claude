import type { Metadata } from "next";
import WatchVideo from "@/components/WatchVideo";
import { CtaBand, PageHero, SectionHead } from "@/components/Blocks";
import { Check } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Keyhole Heart Surgery in Kolkata: How It Works",
  description: "How keyhole heart surgery (endoscopic and robotic) works: 2–3 cm cuts between the ribs, a 3-D camera and fine instruments, without splitting the breastbone.",
  alternates: { canonical: "/keyhole-heart-surgery/" },
};

const compare = [
  ["Access to the heart", "Breastbone split from top to bottom", "Small openings between the ribs"],
  ["Incision", "A long cut down the centre of the chest", "Usually 2–3 cm, often on the right side"],
  ["View", "Direct view with the chest open", "Magnified, high-definition 3-D camera view"],
  ["Bone healing", "Breastbone has to knit back together", "Breastbone is left intact"],
];

const tech = [
  ["/images/robot-console-side.webp", "Surgeon looking into the console of a surgical robot", "The robot", "The surgeon sits at a console and controls the arms that hold the instruments inside the chest. The system filters out hand tremor and scales movements down, so very fine stitches can be placed in a small space."],
  ["/images/echocardiography.webp", "Echocardiography machine being used to scan the heart", "Imaging and TEE", "Transoesophageal echocardiography (TEE) during the operation lets the team check the repair in real time, before you leave the operating theatre. It is led by our specialist cardiac anaesthesiologist."],
  ["/images/surgical-training.webp", "Surgical team training together", "Simulation and training", "Our dry-lab and wet-lab modules let surgeons and teams practise keyhole techniques before using them on patients."],
];

const gallery = [
  ["/images/robot-hand-controls.webp", "The surgeon’s fingers move the instruments"],
  ["/images/robot-draped-arms.webp", "Sterile covers protect the robot arms"],
  ["/images/robot-theatre-console.webp", "The console sits in the same theatre as the patient"],
  ["/images/robot-theatre-team.webp", "The team at the table follows the camera view"],
  ["/images/robot-theatre-ai.webp", "Surgeon at the console. Illustration made with AI."],
  ["/images/robot-arms-ai.webp", "Robot arms at the table. Illustration made with AI."],
];

export default function Page() {
  return (
    <>
      <PageHero crumb="Keyhole heart surgery" eyebrow="Our approach" title="Keyhole heart surgery" lead="We reach the heart through small cuts between the ribs, guided by a camera. The breastbone is not split, so there is no bone to heal and the scar is smaller." image="/images/robot-theatre-blue.webp" alt="Theatre team beside a surgical robot" />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="prose-hiyaa">
            <p className="eyebrow">What it is</p>
            <h2 className="h2 mb-6">Surgery without opening the chest</h2>
            <p className="lead">In conventional heart surgery the breastbone is split so the surgeon can see and reach the heart. In keyhole surgery the surgeon works through small openings between the ribs instead.</p>
            <p className="text-mute">A high-definition camera passed through one opening shows the inside of the heart magnified on a screen. Long, slim instruments passed through the other openings do the repair. Most patients are supported by the heart-lung machine during the operation, as in open surgery. Some bypass operations can be done while the heart is beating.</p>
          </div>
          <div className="grid gap-5">
            <div className="overflow-clip rounded-3xl bg-blush"><div className="parallax h-[220px]"><img src="/images/keyhole-camera-teal.webp" alt="Surgeon holding the camera used in keyhole surgery" loading="lazy" /></div><div className="p-8">
              <h3 className="h3">With a camera</h3>
              <p className="mt-3 text-mute">The surgeon holds the long instruments directly and operates while watching the 3-D camera view. Doctors call this endoscopic surgery. It suits most valve repairs and replacements and closure of holes in the heart.</p>
            </div></div>
            <div className="overflow-clip rounded-3xl bg-peach"><div className="parallax h-[220px]"><img src="/images/robot-console-back.webp" alt="Surgeon seated at the console that controls a surgical robot" loading="lazy" /></div><div className="p-8">
              <h3 className="h3">With a camera and a robot</h3>
              <p className="mt-3 text-mute">A robot holds the instruments, and the surgeon controls it from a console close to the patient. Doctors call this robotic surgery. It helps with very fine work, such as keyhole bypass surgery. The robot never works on its own.</p>
            </div></div>
            <p className="rounded-3xl border border-line p-6 font-display text-[19px] font-semibold">Both are keyhole heart surgery. Your surgeon decides whether a robot would help in your operation.</p>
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

      <WatchVideo schema />

      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Technology" title="The tools behind the precision" />
          <div className="grid gap-8 md:grid-cols-3">
            {tech.map(([img, alt, t, d]) => (
              <article key={t}>
                <div className="parallax aspect-[4/3] rounded-3xl"><img src={img} alt={alt} loading="lazy" /></div>
                <h3 className="h3 mt-6">{t}</h3>
                <p className="mt-3 leading-relaxed text-mute">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-blush">
        <div className="container-x">
          <SectionHead eyebrow="Inside the theatre" title="What robotic help looks like" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map(([img, t]) => <figure key={img}><div className="parallax aspect-[3/2] rounded-3xl"><img src={img} alt={t} loading="lazy" /></div><figcaption className="mt-3 text-[16px] text-mute">{t}</figcaption></figure>)}
          </div>
          <p className="mt-8 text-[14px] text-mute">Stock pictures, shown to explain the equipment.</p>
        </div>
      </section>

      <section className="section bg-leaf">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <SectionHead eyebrow="Is it right for me?" title="Suitability is decided case by case" />
          <div className="space-y-4 text-[17px] text-ink/85">
            <p>Keyhole surgery is suitable for many, but not all, patients. It may not be safe if you have poor heart function, poor lung function or peripheral arterial disease (narrowed leg or groin arteries). Previous chest surgery, the shape of your chest and the type of repair you need also play a part.</p>
            <p>At your consultation Dr Sardar reviews your echo, CT or angiography and explains the options openly, including when conventional surgery or a catheter-based procedure would be the better choice.</p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
