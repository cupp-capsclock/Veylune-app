import { screenshots } from "@/config/site";
import Placeholder from "@/components/placeholder";
import Reveal from "@/components/reveal";
const text = ["Where your listening begins.", "Controls that stay out of the way.", "Your collection, in order.", "The current track, front and center."];
export default function Showcase() {
  return (
    <section id="preview" className="pb-14">
      <div className="mx-auto w-full max-w-2xl px-4">
        <h2 className="text-xl font-semibold">Explore the Experience.</h2>
        <div className="mt-5 grid grid-cols-2 [&_figure]:max-w-none gap-x-2.5 gap-y-8">
          {screenshots.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.1}>
              <Placeholder src={s.src} label={s.title} no={`0${i + 5}`} />
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted">{text[i]}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
