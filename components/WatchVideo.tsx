import { site } from "@/lib/site";
import { JsonLd } from "./Blocks";
import { Check, YouTube } from "./Icons";
import VideoPlayer from "./VideoPlayer";

const video = {
  id: "LqcjK7Qk9CM",
  title: "What is Endoscopic Heart Surgery?",
  poster: "/images/video-keyhole-explained.webp",
  summary: "Dr Sandip Sardar explains keyhole (endoscopic) heart surgery in Bengali: how it is done without cutting the breastbone, how it differs from robotic surgery, and who it does not suit.",
};

const points = ["How the heart is reached without cutting the breastbone", "The difference between working with a camera and with a robot", "Who is safer with open surgery"];

export default function WatchVideo({ schema = false }: { schema?: boolean }) {
  return (
    <section className="section bg-leaf">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <VideoPlayer id={video.id} title={video.title} poster={video.poster} />
        <div>
          <p className="eyebrow">Watch</p>
          <h2 className="h2">Dr Sardar explains keyhole heart surgery</h2>
          <p className="mt-4 font-semibold text-mute">In Bengali, 15 minutes</p>
          <ul className="mt-6 space-y-3">{points.map((x) => <li key={x} className="flex gap-3"><Check className="mt-0.5 size-5 flex-none text-brand" />{x}</li>)}</ul>
          <a href={site.youtube} target="_blank" rel="noopener" className="btn btn-outline mt-8 text-brand-dark"><YouTube /> More videos on YouTube</a>
        </div>
      </div>
      {schema && <JsonLd data={{ "@context": "https://schema.org", "@type": "VideoObject", name: video.title, description: video.summary, thumbnailUrl: `${site.url}${video.poster}`, uploadDate: "2026-07-24T13:49:28Z", duration: "PT15M9S", inLanguage: "bn", embedUrl: `https://www.youtube.com/embed/${video.id}` }} />}
    </section>
  );
}
