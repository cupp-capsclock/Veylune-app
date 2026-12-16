import Reveal from "./reveal";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
export default function Placeholder({ src, poster, label, no, shape = "phone" }: { src: string; poster?: string; label: string; no?: string; shape?: "phone" | "wide" | "strip" | "landscape" }) {
  const isVideo = /\.(mp4|webm)$/i.test(src);
  return (
    <figure className={shape === "phone" ? "w-full max-w-[196px]" : shape === "landscape" || shape === "strip" ? "w-full max-w-[420px]" : "w-full max-w-[310px]"}>
      <Reveal><div className={`relative overflow-hidden rounded-[18px] border border-ink bg-card p-[3px] ${{ phone: "aspect-[9/19]", wide: "aspect-[3/2]", strip: "aspect-[16/5]", landscape: "aspect-[13/5]" }[shape]}`}>
        {src ? isVideo ? <video src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label={`Veylune ${label}`} className="absolute inset-0 h-full w-full rounded-[14px] object-cover p-[3px]" />
          : <Image src={src} alt={`Veylune ${label}`} fill sizes="(max-width:768px) 70vw, 320px" className="rounded-[14px] object-cover p-[3px]" />
          : <div className="grid h-full place-content-center rounded-[14px] bg-alt text-muted"><ImageIcon size={22} strokeWidth={1.4} aria-label="Empty image" /></div>}
      </div></Reveal>
      <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted">{no && <b className="mr-2 text-ink">{no}</b>}{label}</figcaption>
    </figure>
  );
}
