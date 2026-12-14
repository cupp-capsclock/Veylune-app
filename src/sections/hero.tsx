import { app, heroImage } from "@/config/site";
import { wrap, primary, secondary } from "@/lib/ui";
import Logo from "@/components/logo";
import Placeholder from "@/components/placeholder";
import Reveal from "@/components/reveal";
export default function Hero() {
  return (
    <section id="home" className={`${wrap} grid items-center gap-12 py-16 md:grid-cols-[1.4fr_1fr] md:py-28`}>
      <Reveal>
        <p className="text-sm text-muted">VEYLUNE — MUSIC EXPERIENCE</p>
        <h1 className="mt-5 text-6xl font-semibold leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl">{app.tagline}</h1>
        <p className="mt-6 max-w-md text-lg text-muted">A refined music experience built around simplicity, thoughtful design, and the way you listen.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#preview" className={primary}>Explore Veylune</a>
          <a href="#download" className={secondary}>Download APK</a>
        </div>
      </Reveal>
      <Reveal delay={0.15} className="rounded-xl border border-line bg-alt p-8">
        <Logo priority className="mx-auto mb-8 h-32 w-32" />
        <div className="mx-auto max-w-56"><Placeholder src={heroImage} label="App visual" /></div>
      </Reveal>
    </section>
  );
}
