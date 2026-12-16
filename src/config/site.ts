export const app = {
  name: "Veylune", domain: "veylune.web.id", url: "https://veylune.web.id",
  developer: "MkdirCup", category: "Music Application", platform: "Android", package: "APK",
  tagline: "Music, Beyond Limits.",
  title: "Veylune — Music, Beyond Limits.",
  description: "Discover Veylune, a modern music application developed by MkdirCup.",
};
// Isi apkUrl (mis. "/veylune.apk" atau URL rilis) untuk mengaktifkan tombol unduh.
export const download = { apkUrl: "", version: "Coming Soon", releaseDate: "Coming Soon", fileSize: "Coming Soon" };
export const releaseNotes: { version: string; notes: string[] }[] = [];
export const theme = { default: "system", storageKey: "veylune-theme" };
// Taruh gambar di public/screenshots lalu isi src, mis. "/screenshots/home.jpg".
export const screenshots = [
  { title: "Home Screen", src: "/screenshots/home.jpg" },
  { title: "Music Player", src: "/screenshots/player.jpg" },
  { title: "Library", src: "/screenshots/library.jpg" },
  { title: "Now Playing", src: "/screenshots/now-playing.jpg" },
];
export const heroImage = "/screenshots/player.jpg";
export const socials: { label: string; href: string }[] = [];
export const nav = ["Home", "Features", "Preview", "Download", "About"].map((label) => ({ label, href: `#${label.toLowerCase()}` }));
// Foto per fitur (01–04). shape: "phone" tegak, "wide" lebar, "strip" pita panjang.
export const featureImages: { src: string; poster?: string; shape: "phone" | "wide" | "strip" | "landscape"; caption: string }[][] = [
  [{ src: "/screenshots/feature-1.mp4", poster: "/screenshots/feature-1-poster.jpg", shape: "phone", caption: "Modern interface" }],
  [{ src: "/screenshots/mini-player.jpg", shape: "landscape", caption: "Mini player" }, { src: "/screenshots/expanded-player.jpg", shape: "landscape", caption: "Expanded player" }],
  [{ src: "/screenshots/feature-3-dark.jpg", shape: "phone", caption: "Dark mode" }, { src: "/screenshots/feature-3-light.jpg", shape: "phone", caption: "Light mode" }],
  [{ src: "/screenshots/poster.jpg", shape: "phone", caption: "Fitur" }],
];
