import Navbar from "@/components/navbar";
import Hero from "@/sections/hero";
import Showcase from "@/sections/showcase";
import Features from "@/sections/features";
import Info from "@/sections/info";
import Download from "@/sections/download";
import About from "@/sections/about";
import Footer from "@/sections/footer";
export default function Page() {
  return (<><Navbar /><main><Hero /><Features /><Showcase /><Info /><Download /><About /></main><Footer /></>);
}
