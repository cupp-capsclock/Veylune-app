import type { MetadataRoute } from "next";
import { app } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: app.url, changeFrequency: "monthly", priority: 1 }]; }
