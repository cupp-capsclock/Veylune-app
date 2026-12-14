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
// Taruh gambar di public/screenshots lalu isi src, mis. "/screenshots/home.png".
export const screenshots = [
  { title: "Home Screen", src: "" },
  { title: "Music Player", src: "" },
  { title: "Library", src: "" },
  { title: "Now Playing", src: "" },
];
export const heroImage = "";
export const socials: { label: string; href: string }[] = [];
export const nav = ["Home", "Features", "Preview", "Download", "About"].map((label) => ({ label, href: `#${label.toLowerCase()}` }));
// Foto per fitur (01–04). shape: "phone" tegak, "wide" lebar, "strip" pita panjang.
export const featureImages: { src: string; shape: "phone" | "wide" | "strip"; caption: string }[][] = [
  [{ src: "", shape: "phone", caption: "Modern interface" }],
  [{ src: "", shape: "wide", caption: "Mini player" }, { src: "", shape: "wide", caption: "Expanded player" }],
  [{ src: "", shape: "phone", caption: "Minimalist design" }],
  [{ src: "", shape: "phone", caption: "Personal space" }, { src: "", shape: "strip", caption: "Your collection" }],
];
