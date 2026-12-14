"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Monitor, Moon, Settings, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
const items = [["light", "Light", Sun], ["dark", "Dark", Moon], ["system", "System Default", Monitor]] as const;
export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label="Settings" aria-expanded={open} onClick={() => setOpen(!open)}
        className="grid h-10 w-10 place-items-center rounded-full hover:bg-alt">
        <Settings size={22} strokeWidth={1.6} className={`transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
      </button>
      {open && (
        <div className="absolute right-0 top-12 w-48 rounded-lg border border-line bg-card p-1 text-sm">
          <p className="px-3 py-2 text-muted">Theme</p>
          {items.map(([value, label, Icon]) => (
            <button key={value} type="button" aria-pressed={mounted && theme === value}
              onClick={() => { setTheme(value); setOpen(false); }}
              className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left hover:bg-alt">
              <Icon size={16} />{label}
              {mounted && theme === value && <Check size={16} className="ml-auto" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
