import Link from "next/link";
import WatchVideo from "@/components/WatchVideo";
import { CtaBand, Faq, SectionHead } from "@/components/Blocks";
import { Arrow, Check, WhatsApp } from "@/components/Icons";
import { procedureHref, procedurePages } from "@/lib/pages";
import { faqs, procedures, site } from "@/lib/site";

const facts = [
  ["5 mm ports", "Slim openings for the instruments"],
  ["Breastbone intact", "So there is no bone to heal"],
  ["Shorter hospital stay", "With less pain than open surgery"],
];

const steps = [
  ["Consult at Hiyaa", "A full assessment, echo and TEE review, and a clear surgical plan at our clinic in East Kolkata Township.", "/images/heart-consultation.webp", "Doctor explaining a heart model to a patient", "bg-sky"],
  ["Keyhole surgery", "Dr Sardar and team operate through 2–3 cm incisions between the ribs, guided by a 3-D camera and, in some operations, helped by a robot.", "/images/keyhole-ports-light.webp", "Surgeons working with slim instruments through small ports", "bg-peach"],
  ["Recovery with care", "Less pain and a shorter hospital stay, followed by personalised rehabilitation and follow-up visits.", "/images/post-surgery-care.webp", "Doctor reassuring a patient recovering in a hospital bed", "bg-leaf"],
];

const ways = [
  ["With a camera", "The surgeon works with long, fine instruments while watching a magnified, high-definition camera view.", "/images/keyhole-camera-teal.webp", "Surgeon holding the camera used in keyhole surgery", "bg-sky"],
  ["With a robot’s help", "In some operations a robot holds the instruments and follows the surgeon’s hand movements exactly. The surgeon is always in control.", "/images/robot-console-back.webp", "Surgeon seated at the console that controls a surgical robot", "bg-peach"],
];

const theatre = [
  ["/images/robot-hand-controls.webp", "A surgeon’s hands on the controls of a surgical robot", "md:col-span-2 md:row-span-2"],
  ["/images/keyhole-camera-blue.webp", "Gloved hands guiding a keyhole camera", ""],
  ["/images/robot-arms-violet.webp", "Fine robotic instruments in violet theatre light", ""],
  ["/images/robot-theatre-blue.webp", "Theatre team beside a surgical robot", "md:col-span-2"],
];

const accents = ["bg-[#a9d3e2]", "bg-sun", "bg-[#b5d3bd]", "bg-[#c9c3e0]"];
const picture = (slug: string) => procedurePages.find((x) => x.slug === slug);

const benefits = ["Less pain and blood loss", "Shorter hospital stay", "Earlier return to work and daily life", "Breastbone left intact", "A small, discreet scar", "A durable, long-lasting repair"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-sky">
        <img src="/images/hero-heart-hands.webp" alt="Two hands in blue surgical gloves forming the shape of a heart" className="parallax-hero relative -z-10 h-[290px] w-full object-cover object-[93%_center] sm:h-[380px] lg:absolute lg:right-0 lg:top-0 lg:h-auto lg:w-[min(125vw,1900px)] lg:max-w-none" fetchPriority="high" />
        <div className="container-x">
          <div className="pb-14 pt-8 lg:flex lg:min-h-[600px] lg:max-w-[560px] lg:flex-col lg:justify-center lg:py-20">
            <p className="font-display text-[16px] font-semibold text-brand-dark">{site.descriptor}, Kolkata</p>
            <h1 className="mt-5 font-display text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-balance sm:text-[48px] xl:text-[56px]">Heart surgery through the smallest possible incision</h1>
            <p className="mt-6 max-w-[460px] text-[18px] leading-relaxed text-ink/80">Keyhole surgery for valve disease, blocked arteries and holes in the heart, led by cardiac surgeon Dr Sandip Sardar.</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link href="/contact/#book" className="btn btn-primary">Book a consultation <Arrow /></Link>
              <Link href="/keyhole-heart-surgery/" className="font-display text-[16px] font-semibold text-wine underline decoration-wine/40 underline-offset-8 transition hover:decoration-wine">How keyhole surgery works</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section className="border-b border-line bg-white">
        <dl className="container-x grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {facts.map(([k, v]) => (
            <div key={k} className="flex flex-col py-6 sm:px-8 sm:py-9 sm:first:pl-0 sm:last:pr-0">
              <dt className="font-display text-[22px] font-bold leading-tight text-wine lg:text-[26px]">{k}</dt>
              <dd className="mt-1.5 text-[16px] text-mute">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Care model */}
      <section className="section">
        <div className="container-x">
          <SectionHead center eyebrow="How care works at Hiyaa" title="One team with you from first consultation to full recovery" />
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map(([t, d, img, alt, bg], i) => (
              <li key={t} className={`flex flex-col overflow-clip rounded-[32px] ${bg}`}>
                <div className="parallax aspect-[4/3]"><img src={img} alt={alt} loading="lazy" /></div>
                <div className="p-8">
                  <h3 className="font-display text-[24px] font-extrabold leading-tight">{i + 1}. {t}</h3>
                  <p className="mt-3 leading-relaxed text-ink/85">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Approach */}
      <section className="section bg-blush">
        <div className="container-x">
          <SectionHead eyebrow="Our approach" title="What keyhole heart surgery means" lead="Instead of opening the breastbone, we reach the heart through small openings between the ribs. A camera gives a magnified 3-D view, and fine instruments do the work inside the chest." />
          <div className="grid gap-6 lg:grid-cols-2">
            {ways.map(([t, d, img, alt, bg]) => (
              <article key={t} className={`grid overflow-clip rounded-[32px] ${bg}`}>
                <div className="parallax h-[260px] md:h-[360px]"><img src={img} alt={alt} loading="lazy" /></div>
                <div className="p-8 md:p-10"><h3 className="font-display text-[26px] font-extrabold leading-tight">{t}</h3><p className="mt-3 text-[17px] leading-relaxed text-ink/85">{d}</p></div>
              </article>
            ))}
          </div>
          <Link href="/keyhole-heart-surgery/" className="btn btn-outline mt-10 text-brand-dark">Learn about keyhole heart surgery <Arrow /></Link>
        </div>
      </section>

      <WatchVideo />

      {/* Procedures */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="Procedures" title="Complex operations, through a keyhole" lead="The conditions we treat most often with keyhole surgery." />
            <Link href="/procedures/" className="btn btn-outline mb-12 self-start text-brand-dark md:self-auto">All procedures</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {procedures.map((p, i) => (
              <Link key={p.slug} href={procedureHref(p.slug)} className="group flex flex-col overflow-hidden rounded-[28px] border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-wine/10">
                {picture(p.slug) && <img src={picture(p.slug)!.image} alt="" className="aspect-[4/3] w-full bg-white object-cover" loading="lazy" />}
                <span className={`h-2 ${accents[i % 4]}`} />
                <span className="flex flex-1 flex-col p-6">
                  <h3 className="h3">{p.name}</h3>
                  <span className="mt-3 block text-[16px] leading-relaxed text-mute">{p.short}</span>
                  <Arrow className="mt-auto size-9 pt-4 text-brand transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-[14px] text-mute">Some of these illustrations were made with AI.</p>
        </div>
      </section>

      {/* Theatre photos */}
      <section className="section bg-sky">
        <div className="container-x">
          <SectionHead eyebrow="Inside the theatre" title="Small instruments, steady hands" lead="A camera, fine instruments and sometimes a robot, all guided by the surgeon." />
          <div className="grid gap-4 sm:grid-cols-2 md:auto-rows-[230px] md:grid-cols-4">
            {theatre.map(([img, alt, cls]) => <div key={img} className={`parallax h-[220px] rounded-[28px] md:h-full ${cls}`}><img src={img} alt={alt} loading="lazy" /></div>)}
          </div>
          <p className="mt-6 text-[14px] text-mute">Stock photographs, shown to explain the equipment.</p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-peach">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead eyebrow="Why keyhole surgery" title="Back to your life sooner" lead="The same repair as open surgery, with less damage to the chest wall on the way in." />
            <ul className="grid gap-4 sm:grid-cols-2">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[17px]"><span className="mt-0.5 grid size-7 flex-none place-items-center rounded-full bg-sun text-wine"><Check className="size-4" /></span>{b}</li>
              ))}
            </ul>
            <p className="mt-8 text-[14px] text-mute">Not every patient is suitable for keyhole surgery. Your surgeon will advise the safest approach for your heart.</p>
          </div>
          <figure>
            <div className="parallax aspect-[4/3] rounded-3xl"><img src="/images/joyful-recovery.webp" alt="Smiling woman with open arms in warm sunlight as leaves blow past" className="object-[28%_center]" loading="lazy" /></div>
            <figcaption className="mt-3 text-[12px] text-mute">AI generated</figcaption>
          </figure>
        </div>
      </section>

      {/* Surgeon */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-blush">
            <img src="/images/dr-sandip-sardar.webp" alt="Dr Sandip Sardar, cardiac surgeon, in theatre scrubs" width={900} height={1361} className="size-full object-cover object-top" loading="lazy" />
          </div>
          <div>
            <p className="eyebrow">Lead surgeon</p>
            <h2 className="h2">Dr Sandip Sardar</h2>
            <p className="mt-2 font-display text-[18px] font-semibold text-mute">Consultant Cardiac Surgeon and Founder, Hiyaa Heart Foundation</p>
            <blockquote className="mt-8 border-l-4 border-brand pl-6 font-display text-[22px] font-semibold leading-snug md:text-[26px]">“Every heartbeat deserves technology and tenderness in equal measure.”</blockquote>
            <ul className="mt-8 grid gap-3 text-[16px] sm:grid-cols-2">
              {["Robotic cardiac surgery training, National University Hospital, Singapore", "Former faculty, Medica Superspecialty Hospital (2013–2020)", "Teaches keyhole heart surgery to surgeons across India"].map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-0.5 size-5 flex-none text-brand" />{x}</li>
              ))}
            </ul>
            <Link href="/team/dr-sandip-sardar/" className="btn btn-primary mt-9">About Dr Sardar <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* Training + international */}
      <section className="pb-24">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            ["/training/", "/images/surgical-training.webp", "Surgeons training together in an operating theatre", "For surgeons", "Training the next generation", "Workshops, masterclasses and hands-on dry-lab and wet-lab courses in keyhole heart surgery."],
            ["/international-patients/", "/images/kolkata-howrah-bridge.webp", "Howrah Bridge in Kolkata at sunrise", "From abroad", "International patients", "Report review and a cost estimate before you travel, plus help with visas, travel and your stay in Kolkata."],
          ].map(([href, img, alt, tag, t, d]) => (
            <Link key={href} href={href} className="group relative isolate flex min-h-[420px] flex-col justify-end overflow-clip rounded-3xl p-8 text-white md:p-10">
              <div className="absolute inset-0 -z-10"><div className="parallax size-full"><img src={img} alt={alt} className="transition-[scale] duration-500 group-hover:scale-105" loading="lazy" /></div></div>
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-wine via-wine/85 via-45% to-wine/10" />
              <p className="eyebrow !text-brand-light">{tag}</p>
              <h2 className="font-display text-[30px] font-extrabold leading-tight">{t}</h2>
              <p className="mt-3 max-w-md text-white/85">{d}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-display font-bold">Find out more <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-blush">
        <div className="container-x grid gap-12 lg:grid-cols-[4fr_8fr]">
          <div>
            <SectionHead eyebrow="Questions" title="What patients ask us" lead="Answers to the questions we hear most at the clinic." />
            <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-wa -mt-4"><WhatsApp /> Ask us on WhatsApp</a>
          </div>
          <Faq items={faqs.slice(0, 5)} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
