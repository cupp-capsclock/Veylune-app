"use client";
import { ThemeProvider } from "next-themes";
import { theme } from "@/config/site";
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme={theme.default} storageKey={theme.storageKey} enableSystem>
      {children}
    </ThemeProvider>
  );
}
