import Reveal from "./reveal";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
export default function Placeholder({ src, label, no, shape = "phone" }: { src: string; label: string; no?: string; shape?: "phone" | "wide" | "strip" }) {
  return (
    <figure className={shape === "phone" ? "w-full max-w-[196px]" : "w-full max-w-[310px]"}>
      <Reveal><div className={`relative overflow-hidden rounded-[18px] border border-ink bg-card p-[3px] ${{ phone: "aspect-[9/19]", wide: "aspect-[3/2]", strip: "aspect-[16/5]" }[shape]}`}>
        {src ? <Image src={src} alt={`Veylune ${label}`} fill sizes="(max-width:768px) 70vw, 320px" className="rounded-[14px] object-cover p-[3px]" />
          : <div className="grid h-full place-content-center rounded-[14px] bg-alt text-muted"><ImageIcon size={22} strokeWidth={1.4} aria-label="Empty image" /></div>}
      </div></Reveal>
      <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted">{no && <b className="mr-2 text-ink">{no}</b>}{label}</figcaption>
    </figure>
  );
}
