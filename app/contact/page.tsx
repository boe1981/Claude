import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Clock, Mail, Phone, Pin, WhatsApp, YouTube } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Consultation with a Heart Surgeon in Kolkata",
  description: "Book a consultation at Hiyaa Heart Foundation, 256 Rash Behari Avenue, East Kolkata Township. Call or WhatsApp +91 86972 67710.",
  alternates: { canonical: "/contact/" },
};

export default function Page() {
  const c = site.clinic;
  const rows = [
    { icon: <Pin className="size-5" />, t: "Hiyaa clinic", d: <>{c.street}, {c.locality}<br />{c.city}, {c.region} {c.postcode}<br /><a href={c.maps} target="_blank" rel="noopener" className="font-semibold text-brand-dark underline">Get directions</a></> },
    { icon: <Phone className="size-5" />, t: "Phone and WhatsApp", d: <a href={site.phoneHref} className="hover:underline">{site.phone}</a> },
    { icon: <Mail className="size-5" />, t: "Email", d: site.email },
    { icon: <Clock className="size-5" />, t: "Clinic hours", d: site.hours },
  ];
  return (
    <section id="book" className="relative isolate overflow-hidden bg-sky">
      <img src="/images/heart-consultation.webp" alt="" className="parallax-hero absolute inset-0 -z-10 size-full object-cover opacity-10 mix-blend-luminosity" />
      <div className="container-x grid gap-12 py-20 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-28">
        <div>
          <p className="eyebrow">Contact and appointments</p>
          <h1 className="h1">Book a consultation</h1>
          <p className="mt-5 max-w-md text-[19px] text-ink/85">Your heart deserves precision and care. Call, message us on WhatsApp or send the form, and our team will confirm a time.</p>
          <dl className="mt-10 space-y-6">
            {rows.map((r) => (
              <div key={r.t} className="flex gap-4">
                <span className="grid size-11 flex-none place-items-center rounded-full bg-white text-brand">{r.icon}</span>
                <div><dt className="font-display font-bold">{r.t}</dt><dd className="mt-1 text-ink/85">{r.d}</dd></div>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-wa"><WhatsApp /> Message us on WhatsApp</a>
            <a href={site.whatsappChannel} target="_blank" rel="noopener" className="btn border border-brand/40 text-brand-dark hover:bg-white/50"><WhatsApp /> Follow our channel</a>
            <a href={site.youtube} target="_blank" rel="noopener" className="btn border border-brand/40 text-brand-dark hover:bg-white/50"><YouTube /> Watch on YouTube</a>
          </div>
          <p className="mt-8 rounded-2xl bg-white/70 p-5 text-[14px] text-ink/85">Consultations take place at the Hiyaa clinic. Surgery is performed at our partner hospital in Kolkata, which we explain at your consultation. In a medical emergency call 112.</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
