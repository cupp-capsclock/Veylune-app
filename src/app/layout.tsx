import type { Metadata } from "next";
import { Fraunces, Space_Grotesk, Space_Mono, Caveat } from "next/font/google";
import Providers from "@/components/providers";
import { app } from "@/config/site";
import "@/styles/globals.css";
const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font" });
const serif = Fraunces({ subsets: ["latin"], variable: "--serif" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--mono" });
const hand = Caveat({ subsets: ["latin"], variable: "--hand" });
export const metadata: Metadata = {
  metadataBase: new URL(app.url),
  title: app.title, description: app.description,
  alternates: { canonical: "/" },
  openGraph: { title: app.title, description: app.description, url: app.url, siteName: app.name, type: "website" },
  twitter: { card: "summary_large_image", title: app.title, description: app.description },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable} ${hand.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased"><Providers>{children}</Providers></body>
    </html>
  );
}
