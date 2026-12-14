import { app, nav, socials } from "@/config/site";
import { wrap } from "@/lib/ui";
import Logo from "@/components/logo";
export default function Footer() {
  return (
    <footer className="border-t border-line py-12 text-sm text-muted">
      <div className={`${wrap} grid gap-8`}>
        <div className="flex items-center gap-3 text-ink"><Logo className="h-10 w-10" /><div><p className="font-semibold tracking-widest">VEYLUNE</p><p>{app.tagline}</p></div></div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {[...nav, ...socials].map((n) => <a key={n.label} href={n.href} className="hover:text-ink">{n.label}</a>)}
        </nav>
        <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-6">
          <p>By {app.developer}</p><p>{app.domain}</p><p>© 2026 Veylune. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
