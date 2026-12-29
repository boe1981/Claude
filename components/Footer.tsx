import Link from "next/link";
import { procedureHref } from "@/lib/pages";
import { nav, procedures, site } from "@/lib/site";
import { Brand } from "./Header";
import { WhatsApp, YouTube } from "./Icons";

export default function Footer() {
  const c = site.clinic;
  return (
    <footer className="bg-wine text-white/85">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-16 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <Brand light />
          <p className="mt-5 text-[15px] leading-relaxed">{site.descriptor}. {site.signature}</p>
          <a href={site.whatsappChannel} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[14px] font-semibold text-white hover:bg-white/10"><WhatsApp /> Follow our WhatsApp channel</a>
          <a href={site.youtube} target="_blank" rel="noopener" className="mt-3 flex w-fit items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[14px] font-semibold text-white hover:bg-white/10"><YouTube /> Dr Sardar on YouTube</a>
        </div>
        <div>
          <h2 className="mb-4 text-[15px] font-bold text-white">Explore</h2>
          <ul className="space-y-2.5 text-[15px]">
            {nav.map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-[15px] font-bold text-white">Procedures</h2>
          <ul className="space-y-2.5 text-[15px]">
            {procedures.map((p) => <li key={p.slug}><Link className="hover:text-white" href={procedureHref(p.slug)}>{p.name}</Link></li>)}
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-4 text-[15px] font-bold text-white">Visit the clinic</h2>
          <address className="space-y-2.5 text-[15px] not-italic">
            <p>{c.street}, {c.locality}<br />{c.city}, {c.region} {c.postcode}</p>
            <p><a className="hover:text-white" href={site.phoneHref}>{site.phone}</a></p>
            <p>{site.email}</p>
            <p>{site.hours}</p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-[13px] text-white/80 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>The information on this website is general and is not a substitute for a medical consultation. <Link href="/privacy/" className="underline hover:text-white">Privacy</Link></p>
        </div>
      </div>
    </footer>
  );
}
