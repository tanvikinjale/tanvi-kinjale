import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TechStrip from "@/components/sections/TechStrip";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Achievements from "@/components/sections/Achievements";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TechStrip />
        <About />
        <Work />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
