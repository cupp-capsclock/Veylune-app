import { featureImages } from "@/config/site";
import { h2 } from "@/lib/ui";
import Placeholder from "@/components/placeholder";
import Reveal from "@/components/reveal";
const items = [
  ["Modern Interface", "A clear layout that makes every control easy to find.", ["Clean layout", "Clear typography"], "easy on the eyes"],
  ["Seamless Listening", "Designed to keep your attention on the music.", ["Focused player", "Simple controls"], "just press play"],
  ["Minimalist Design", "Only what you need, with room to breathe.", ["Monochrome", "Light and dark"], "less, but better"],
  ["Personal Music Experience", "Made around the way you listen.", ["Your library", "Your way"], "yours"],
] as const;
export default function Features() {
  return (
    <section id="features" className="py-14">
      <div className="mx-auto w-full max-w-2xl px-5">
        <div className="border-y border-ink py-1" />
        <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-muted">Features</p>
        <h2 className={`${h2} mt-3`}>Everything in Its Place.</h2>
        <ol className="mt-8">
          {items.map(([title, body, points, note], i) => (
            <li key={title} className="border-b border-line py-8">
              <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-[18px]">
                <span className="pt-1 font-mono text-xs text-muted">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold leading-snug">{title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{body}</p>
                  <ul className="mt-4 border-t border-line font-mono text-[11px] uppercase tracking-wider">
                    {points.map((p, n) => <li key={p} className="border-b border-line py-2.5"><Reveal delay={n * 0.06}>+ {p}</Reveal></li>)}
                  </ul>
                  <Reveal delay={0.1}><p className="mt-4 origin-left -rotate-3 font-hand text-xl">{note}</p></Reveal>
                  {featureImages[i].map((img) => (
                    <div key={img.caption} className="mt-5"><Placeholder src={img.src} shape={img.shape} label={img.caption} no={`0${i + 1}`} /></div>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
