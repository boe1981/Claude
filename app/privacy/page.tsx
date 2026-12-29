import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy/" }, robots: { index: false } };

export default function Page() {
  return (
    <section className="section">
      <div className="container-x max-w-3xl prose-hiyaa">
        <h1 className="h1 mb-8">Privacy policy</h1>
        <p>{site.name} respects your privacy. This page explains what information we collect through this website and how we use it.</p>
        <h2 className="h3 mt-8 mb-3">What we collect</h2>
        <p>This website does not use advertising trackers. If you contact us by phone, WhatsApp, email or the appointment form, we receive the details you choose to share, such as your name, phone number and information about your health.</p>
        <p className="mt-4">Some pages show a video from YouTube. Nothing is loaded from YouTube until you press play. After that, YouTube (Google) may collect information under its own privacy policy.</p>
        <h2 className="h3 mt-8 mb-3">How we use it</h2>
        <p>We use your details only to respond to you, arrange your consultation and provide your care. We do not sell or share your information for marketing. Medical information is kept confidential in line with applicable Indian law, including the Digital Personal Data Protection Act, 2023.</p>
        <h2 className="h3 mt-8 mb-3">Your choices</h2>
        <p>You can ask us to see, correct or delete the information we hold about you by contacting us at {site.phone}.</p>
        <h2 className="h3 mt-8 mb-3">Medical disclaimer</h2>
        <p>The content on this website is general information and is not a substitute for advice from a doctor who has examined you.</p>
      </div>
    </section>
  );
}
