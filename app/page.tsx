import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MouseGlow from "@/components/MouseGlow";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <main className="relative bg-[#050816] text-white overflow-hidden">

      <MouseGlow/>

      <Navbar/>

      <Hero/>
      <About />
    <Skills/>
    <Experience />
    </main>
  );
}