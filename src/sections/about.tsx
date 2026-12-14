import { app } from "@/config/site";
import { wrap, section, h2 } from "@/lib/ui";
import Reveal from "@/components/reveal";
export default function About() {
  return (
    <section id="about" className={section}>
      <Reveal className={`${wrap} grid gap-8 md:grid-cols-2`}>
        <h2 className={h2}>About Veylune.</h2>
        <div>
          <p className="text-xl leading-relaxed">Veylune is a modern music application focused on simplicity, thoughtful details, and a comfortable listening experience.</p>
          <p className="mt-6 text-muted">Designed and developed with passion.</p>
          <p className="mt-1 font-semibold">By {app.developer}</p>
        </div>
      </Reveal>
    </section>
  );
}
