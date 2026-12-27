import Link from "next/link";
import type { ReactNode } from "react";
import { faqs, site } from "@/lib/site";
import { Arrow, Phone, WhatsApp } from "./Icons";

export function PageHero({ eyebrow, title, lead, image, alt, crumb }: { eyebrow: string; title: string; lead: string; image: string; alt: string; crumb: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-wine text-white">
      <img src={image} alt={alt} className="absolute inset-0 -z-10 size-full object-cover opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-wine via-wine/85 to-wine/20" />
      <div className="container-x py-20 md:py-28">
        <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-white/70"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span> <span className="text-white">{crumb}</span></nav>
        <p className="eyebrow !text-brand-light">{eyebrow}</p>
        <h1 className="h1 max-w-3xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-white/85">{lead}</p>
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
    <section className="relative isolate overflow-hidden bg-brand text-white">
      <img src="/images/operating-theatre.webp" alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-15 mix-blend-luminosity" />
      <div className="container-x flex flex-col gap-8 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="h2">{title}</h2>
          <p className="mt-4 text-[18px] text-white/85">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact/#book" className="btn btn-light">Book consultation <Arrow /></Link>
          <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-outline text-white"><WhatsApp className="size-5" /> WhatsApp</a>
          <a href={site.phoneHref} className="btn btn-outline text-white"><Phone /> Call</a>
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
