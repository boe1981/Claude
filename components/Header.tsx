import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Clock, Menu, Phone, Pin, WhatsApp } from "./Icons";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center" aria-label={`${site.name} home`}>
      <img src={light ? "/images/logo-white.png" : "/images/logo.png"} alt={site.name} width={900} height={296} className="h-12 w-auto md:h-14" />
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-wine text-[13px] text-white/85 md:block">
        <div className="container-x flex h-10 items-center gap-6">
          <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-white"><Phone className="size-3.5" />{site.phone}</a>
          <span className="hidden items-center gap-1.5 sm:flex"><Clock className="size-3.5" />{site.hours}</span>
          <span className="hidden items-center gap-1.5 lg:flex"><Pin className="size-3.5" />256 Rash Behari Avenue, East Kolkata Township</span>
          <a href={site.whatsapp} target="_blank" rel="noopener" className="ml-auto flex items-center gap-1.5 font-semibold text-white hover:text-brand-light"><WhatsApp className="size-4" />WhatsApp us</a>
        </div>
      </div>
      <div className="border-b border-line bg-white/95 backdrop-blur">
        <div className="container-x flex h-20 items-center gap-6">
          <Brand />
          <nav aria-label="Main" className="ml-auto hidden items-center gap-6 xl:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="text-[15px] font-semibold text-mute transition-colors hover:text-brand">{n.label}</Link>
            ))}
          </nav>
          <Link href="/contact/#book" className="btn btn-primary ml-auto hidden min-h-11 px-5 text-[15px] sm:inline-flex xl:ml-0">Book consultation</Link>
          <details className="group relative ml-auto sm:ml-0 xl:hidden">
            <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-line text-ink [&::-webkit-details-marker]:hidden" aria-label="Open menu"><Menu /></summary>
            <nav aria-label="Mobile" className="absolute right-0 top-14 w-72 rounded-2xl border border-line bg-white p-3 shadow-xl">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="block rounded-xl px-4 py-3 font-semibold text-ink hover:bg-blush">{n.label}</Link>
              ))}
              <Link href="/contact/#book" className="btn btn-primary mt-2 w-full">Book consultation</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
