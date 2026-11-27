import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="mx-auto max-w-[680px] px-5 sm:px-8">
      <Hero />
      <Highlights />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
}
