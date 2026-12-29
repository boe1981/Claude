import Link from "next/link";
import type { ReactNode } from "react";
import { faqs, site } from "@/lib/site";
import { Arrow, Phone, WhatsApp } from "./Icons";

export function PageHero({ eyebrow, title, lead, image, alt, crumb, parent, panel = false, note }: { eyebrow: string; title: string; lead: string; image: string; alt: string; crumb: string; parent?: { href: string; label: string }; /** show the picture clearly beside the text instead of dimmed behind it */ panel?: boolean; /** caption under the panel picture */ note?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-sky">
      {!panel && <img src={image} alt={alt} className="parallax-hero absolute inset-0 -z-10 size-full object-cover opacity-30 lg:left-auto lg:w-[62%] lg:opacity-100" />}
      {!panel && <div className="absolute inset-0 -z-10 bg-gradient-to-r from-sky via-sky/80 to-sky/40 lg:left-auto lg:w-[62%] lg:via-sky/75 lg:to-sky/10" />}
      <div className={`container-x py-20 md:py-28 ${panel ? "grid items-center gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20" : ""}`}>
        <div>
        <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-mute"><Link href="/" className="hover:text-ink">Home</Link> <span aria-hidden>/</span> {parent && <><Link href={parent.href} className="hover:text-ink">{parent.label}</Link> <span aria-hidden>/</span> </>}<span className="text-ink">{crumb}</span></nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1 max-w-3xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-ink/85 lg:max-w-xl">{lead}</p>
        </div>
        {panel && <figure><img src={image} alt={alt} className="w-full rounded-3xl bg-white" />{note && <figcaption className="mt-3 text-[14px] text-mute">{note}</figcaption>}</figure>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, center = false, light = false }: { eyebrow?: string; title: string; lead?: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} mb-12 max-w-3xl`}>
      {eyebrow && <p className={`eyebrow ${light ? "!text-brand-light" : ""}`}>{eyebrow}</p>}
      <h2 className={`h2 ${light ? "text-white" : ""}`}>{title}</h2>
      {lead && <p className={`lead mt-5 ${light ? "!text-white/80" : ""}`}>{lead}</p>}
    </div>
  );
}

export function CtaBand({ title = "Talk to a heart surgeon about your options", text = "Book a consultation at the Hiyaa clinic. Bring your reports and we will explain whether keyhole surgery is right for you." }: { title?: string; text?: string }) {
  return (
    <section className="relative isolate bg-sky">
      <div className="container-x flex flex-col gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="h2">{title}</h2>
          <p className="mt-4 text-[18px] text-mute">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact/#book" className="btn btn-primary">Book consultation <Arrow /></Link>
          <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-outline text-brand-dark"><WhatsApp className="size-5" /> WhatsApp</a>
          <a href={site.phoneHref} className="btn btn-outline text-brand-dark"><Phone /> Call</a>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 md:px-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[18px] font-bold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid size-8 flex-none place-items-center rounded-full bg-blush text-brand transition-transform group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-mute">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
