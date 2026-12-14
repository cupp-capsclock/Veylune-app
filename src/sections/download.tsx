import { Download } from "lucide-react";
import { app, download, releaseNotes } from "@/config/site";
import { wrap, section, h2, primary } from "@/lib/ui";
import SpecList from "@/components/spec-list";
import Reveal from "@/components/reveal";
export default function DownloadSection() {
  return (
    <section id="download" className={`${section} bg-alt`}>
      <Reveal className={wrap}>
        <div className="grid gap-10 rounded-xl border border-line bg-card p-6 md:grid-cols-2 md:p-12">
          <div>
            <h2 className={h2}>Get Veylune.</h2>
            <p className="mt-4 text-muted">Experience music through a different perspective.</p>
            {download.apkUrl ? (
              <a href={download.apkUrl} className={`${primary} mt-8`}><Download size={16} />Download for Android</a>
            ) : (
              <>
                <button type="button" disabled className={`${primary} mt-8 cursor-not-allowed opacity-50 hover:translate-y-0`}><Download size={16} />Download for Android</button>
                <p className="mt-3 text-sm text-muted">The APK is coming soon.</p>
              </>
            )}
          </div>
          <SpecList rows={[["Application Name", app.name], ["Platform", app.platform], ["Version", download.version], ["File Size", download.fileSize], ["Developer", app.developer]]} />
        </div>
        {releaseNotes.map((r) => (
          <div key={r.version} className="mt-8">
            <h3 className="font-semibold">Version {r.version}</h3>
            <ul className="mt-2 list-disc pl-5 text-muted">{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
