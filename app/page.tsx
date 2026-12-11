import Hero from "@/components/Hero";
import Work from "@/components/Work";
import CaseStudy from "@/components/CaseStudy";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Work />
      <CaseStudy />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}
