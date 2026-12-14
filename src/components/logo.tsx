import Image from "next/image";
import src from "@/assets/logo.png";
// Logo asli berwarna putih; di light mode hanya warnanya dibuat hitam.
export default function Logo({ className = "h-8 w-8", priority = false }) {
  return <Image src={src} alt="Veylune logo" priority={priority} sizes="(max-width:768px) 80vw, 420px" className={`invert dark:invert-0 ${className}`} />;
}
