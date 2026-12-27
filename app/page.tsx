import Link from "next/link";
import { CtaBand, Faq, SectionHead } from "@/components/Blocks";
import { Arrow, Check, WhatsApp } from "@/components/Icons";
import { faqs, procedures, site } from "@/lib/site";

const creds = [["Faculty", "Endoscopic Cardiac Surgeons (ECS) Club"]];

const steps = [
  ["Consult at Hiyaa", "A full assessment, echo and TEE review, and a clear surgical plan at our clinic in Chambers Mall, East Kolkata Township."],
  ["Keyhole surgery", "Dr Sardar and team operate through 2–3 cm incisions between the ribs, using 3-D endoscopic and robotic systems."],
  ["Recovery with care", "Less pain and a shorter hospital stay, followed by personalised rehabilitation and follow-up visits."],
];

const benefits = ["Less pain and blood loss", "Shorter hospital stay", "Earlier return to work and daily life", "Breastbone left intact", "A small, discreet scar", "A durable, long-lasting repair"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-wine text-white">
        <img src="/images/hero-heart.webp" alt="A glowing illustration of the human heart held in an open hand" className="absolute inset-0 -z-10 size-full object-cover object-[33%_center] md:object-[30%_center]" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-wine via-wine/85 to-wine/10 md:bg-gradient-to-l md:from-wine/95 md:via-wine/60 md:to-transparent" />
        <div className="container-x grid min-h-[min(78vh,760px)] items-end pb-14 pt-64 md:items-center md:justify-items-end md:py-20">
          <div className="max-w-2xl md:max-w-[min(42rem,52%)]">
            <p className="eyebrow !text-brand-light">{site.descriptor}, Kolkata</p>
            <h1 className="h1">Heart surgery through the smallest possible incision</h1>
            <p className="mt-6 max-w-xl text-[19px] leading-relaxed text-white/85">Robotic and endoscopic keyhole surgery for valve disease, coronary bypass and holes in the heart, led by cardiac surgeon Dr Sandip Sardar. Less pain, a shorter stay and a faster return to life.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact/#book" className="btn btn-primary">Book a consultation <Arrow /></Link>
              <Link href="/keyhole-heart-surgery/" className="btn btn-outline text-white">How keyhole surgery works</Link>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/20 pt-8">
              <div><dt className="text-[14px] text-white/70">Incision size</dt><dd className="whitespace-nowrap font-display text-[22px] font-extrabold sm:text-[28px]">2–3 cm</dd></div>
              <div><dt className="text-[14px] text-white/70">Breastbone</dt><dd className="whitespace-nowrap font-display text-[22px] font-extrabold sm:text-[28px]">Intact</dd></div>
              <div><dt className="text-[14px] text-white/70">Procedures</dt><dd className="whitespace-nowrap font-display text-[22px] font-extrabold sm:text-[28px]">6 types</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="border-b border-line bg-white">
        <div className="container-x flex justify-center py-8">
          {creds.map(([k, v]) => (
            <div key={k} className="border-l-2 border-brand pl-4">
              <p className="text-[13px] font-semibold text-brand">{k}</p>
              <p className="mt-1 text-[15px] font-semibold leading-snug">{v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Care model */}
      <section className="section bg-blush">
        <div className="container-x">
          <SectionHead center eyebrow="How care works at Hiyaa" title="One team with you from first consultation to full recovery" />
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t} className="relative rounded-3xl bg-white p-8">
                <span className="grid size-12 place-items-center rounded-full bg-brand font-display text-[20px] font-extrabold text-white">{i + 1}</span>
                <h3 className="h3 mt-6">{t}</h3>
                <p className="mt-3 leading-relaxed text-mute">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Approach */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <img src="/images/keyhole-surgery-team.webp" alt="Surgical team performing a minimally invasive operation" className="aspect-[4/3] w-full rounded-3xl object-cover" loading="lazy" />
            <div className="absolute -bottom-6 right-4 max-w-[260px] rounded-2xl bg-brand p-5 text-white shadow-xl md:-right-6">
              <p className="font-display text-[15px] font-bold leading-snug">Every robotic heart operation is endoscopic. Not every endoscopic operation needs a robot.</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Our approach</p>
            <h2 className="h2">One approach to heart surgery, two levels of technology</h2>
            <p className="lead mt-5">Instead of opening the breastbone, we reach the heart through small openings between the ribs. A camera gives a magnified 3-D view, and fine instruments do the work inside the chest.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line p-6"><h3 className="h3">Endoscopic</h3><p className="mt-2 text-[16px] text-mute">The surgeon works with long, fine instruments under high-definition camera vision.</p></div>
              <div className="rounded-2xl border border-line p-6"><h3 className="h3">Robotic-assisted</h3><p className="mt-2 text-[16px] text-mute">Robotic arms turn the surgeon’s hand movements into precise, tremor-free micro-movements.</p></div>
            </div>
            <Link href="/keyhole-heart-surgery/" className="mt-8 inline-flex items-center gap-2 font-display font-bold text-brand hover:gap-3 transition-all">Learn about keyhole heart surgery <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* Procedures */}
      <section className="section bg-blush">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="Procedures" title="Complex heart operations, through a keyhole" lead="The conditions we treat most often with a minimally invasive approach." />
            <Link href="/procedures/" className="btn btn-outline mb-12 self-start text-brand md:self-auto">All procedures</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {procedures.map((p) => (
              <Link key={p.slug} href={`/procedures/#${p.slug}`} className="group flex flex-col rounded-3xl bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-wine/10">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-blush px-3 py-1 text-[13px] font-semibold text-brand">{p.robotic ? "Endoscopic or robotic" : "Endoscopic"}</span>
                  <Arrow className="size-5 text-brand transition group-hover:translate-x-1" />
                </div>
                <h3 className="h3 mt-5">{p.name}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-mute">{p.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-wine text-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead light eyebrow="Why keyhole surgery" title="Back to your life sooner" lead="The same repair as open surgery, with less damage to the chest wall on the way in." />
            <ul className="grid gap-4 sm:grid-cols-2">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[17px]"><span className="mt-0.5 grid size-7 flex-none place-items-center rounded-full bg-brand"><Check className="size-4" /></span>{b}</li>
              ))}
            </ul>
            <p className="mt-8 text-[14px] text-white/60">Not every patient is suitable for keyhole surgery. Your surgeon will advise the safest approach for your heart.</p>
          </div>
          <img src="/images/happy-recovery.webp" alt="Smiling older man recovering in hospital, talking to family on his phone" className="aspect-[4/3] w-full rounded-3xl object-cover" loading="lazy" />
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
              {["Faculty, Endoscopic Cardiac Surgeons (ECS) Club", "Robotic cardiac surgery training, National University Hospital, Singapore", "Former faculty, Medica Superspecialty Hospital (2013–2020)", "Teaches endoscopic and robotic techniques to surgeons across India"].map((x) => (
                <li key={x} className="flex gap-3"><Check className="mt-0.5 size-5 flex-none text-brand" />{x}</li>
              ))}
            </ul>
            <Link href="/team/" className="btn btn-primary mt-9">Meet the team <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* Training + international */}
      <section className="pb-24">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            ["/training/", "/images/surgical-training.webp", "Surgeons training together in an operating theatre", "For surgeons", "Training the next generation", "Workshops, masterclasses and hands-on dry-lab and wet-lab courses in minimally invasive cardiac surgery."],
            ["/international-patients/", "/images/kolkata-howrah-bridge.webp", "Howrah Bridge in Kolkata at sunrise", "From abroad", "International patients", "Report review and a cost estimate before you travel, plus help with visas, travel and your stay in Kolkata."],
          ].map(([href, img, alt, tag, t, d]) => (
            <Link key={href} href={href} className="group relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl p-8 text-white md:p-10">
              <img src={img} alt={alt} className="absolute inset-0 -z-10 size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-wine via-wine/60 to-transparent" />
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
