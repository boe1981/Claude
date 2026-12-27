import Link from "next/link";
import { site } from "@/lib/site";
import { Phone, WhatsApp } from "./Icons";

// Thumb-reach actions on phones: call, WhatsApp, book.
export default function MobileBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[12px] font-semibold";
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-50 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(14,34,53,.08)] md:hidden">
      <a href={site.phoneHref} className={`${item} text-ink`}><Phone className="size-5" />Call</a>
      <a href={site.whatsapp} target="_blank" rel="noopener" className={`${item} text-wa`}><WhatsApp className="size-5" />WhatsApp</a>
      <Link href="/contact/#book" className={`${item} m-1.5 rounded-xl bg-brand text-white`}><span className="font-display text-[15px] font-bold">Book</span>consultation</Link>
    </nav>
  );
}
