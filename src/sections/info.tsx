import { app, download } from "@/config/site";
import { wrap, section, h2 } from "@/lib/ui";
import SpecList from "@/components/spec-list";
import Reveal from "@/components/reveal";
export default function Info() {
  return (
    <section id="information" className={section}>
      <Reveal className={`${wrap} grid gap-10 md:grid-cols-2`}>
        <h2 className={h2}>Product Information</h2>
        <SpecList rows={[["Product", app.name], ["Category", app.category], ["Platform", app.platform], ["Package", app.package], ["Developer", app.developer], ["Version", download.version], ["Release", download.releaseDate]]} />
      </Reveal>
    </section>
  );
}
