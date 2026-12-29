"use client";
import { useState } from "react";
import { site } from "@/lib/site";
import { WhatsApp } from "./Icons";

const reasons = ["Valve problem", "Coronary bypass", "Hole in the heart (ASD/VSD)", "Second opinion", "International patient", "Training or workshop", "Other"];

// Prepares a WhatsApp message to the clinic. An email backend (e.g. Resend) can be added later.
export default function ContactForm() {
  const [link, setLink] = useState<string | null>(null);
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (!v("name") || !v("phone")) { setError("Please add your name and phone number."); return; }
    setError("");
    const text = [
      `Hello ${site.name}, I would like to book a consultation.`,
      `Name: ${v("name")}`, `Phone: ${v("phone")}`, `City/country: ${v("city") || "-"}`, `Reason: ${v("reason")}`,
      v("message") && `Message: ${v("message")}`,
    ].filter(Boolean).join("\n");
    setLink(`${site.whatsapp}?text=${encodeURIComponent(text)}`);
  }

  const field = "mt-1.5 block w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10";
  return (
    <form onSubmit={onSubmit} noValidate className="grid content-start gap-4 self-start rounded-3xl bg-white p-6 text-ink shadow-xl shadow-wine/10 md:p-9">
      <h3 className="h3">Request an appointment</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-[15px] font-semibold">Full name<input name="name" id="name" autoComplete="name" required className={field} /></label>
        <label className="text-[15px] font-semibold">Phone number<input name="phone" id="phone" type="tel" autoComplete="tel" required className={field} /></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-[15px] font-semibold">City and country<input name="city" id="city" autoComplete="address-level2" className={field} /></label>
        <label className="text-[15px] font-semibold">Reason for visit
          <select name="reason" id="reason" className={field}>{reasons.map((r) => <option key={r}>{r}</option>)}</select>
        </label>
      </div>
      <label className="text-[15px] font-semibold">Message (optional)<textarea name="message" id="message" rows={4} className={field} placeholder="Tell us briefly about your condition or reports" /></label>
      {error && <p role="alert" className="text-[15px] font-semibold text-[#a8433a]">{error}</p>}
      {link ? (
        <div role="status" className="rounded-2xl bg-emerald-50 p-5">
          <p className="mb-3 text-[15px]">Your message is ready. Tap below to send it to us on WhatsApp.</p>
          <a href={link} target="_blank" rel="noopener" className="btn btn-wa"><WhatsApp /> Send on WhatsApp</a>
        </div>
      ) : (
        <button type="submit" className="btn btn-primary w-full sm:w-auto sm:justify-self-start"><WhatsApp /> Continue on WhatsApp</button>
      )}
      <p className="text-[13px] text-mute">We use your details only to respond to your request. Please do not share emergency symptoms here; in an emergency call 112 or go to the nearest hospital.</p>
    </form>
  );
}
