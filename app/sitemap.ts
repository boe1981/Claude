import type { MetadataRoute } from "next";
import { procedurePages, surgeon } from "@/lib/pages";
import { site } from "@/lib/site";
export const dynamic = "force-static";
const paths = ["", "keyhole-heart-surgery/", "procedures/", "team/", "your-journey/", "training/", "international-patients/", "contact/", "heart-quiz/", "smoking-quiz/", ...procedurePages.map((p) => `procedures/${p.path}/`), surgeon.path.slice(1)];
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${site.url}/${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.8 }));
}
