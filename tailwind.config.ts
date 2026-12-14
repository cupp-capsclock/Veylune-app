import type { Config } from "tailwindcss";
const v = (n: string) => `var(--${n})`;
export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: v("bg"), alt: v("alt"), ink: v("ink"), muted: v("muted"), line: v("line"), card: v("card") },
    fontFamily: { serif: ["var(--serif)", "serif"], mono: ["var(--mono)", "monospace"], hand: ["var(--hand)", "cursive"], sans: ["var(--font)", "system-ui", "sans-serif"] },
  } },
} satisfies Config;
