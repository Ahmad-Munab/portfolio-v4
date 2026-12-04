import Nav from "@/components/nav/Nav";
import CommandPalette from "@/components/nav/CommandPalette";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Ticker from "@/components/sections/Ticker";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Activities from "@/components/sections/Activities";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import BackToTop from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <>
      <Nav />
      <CommandPalette />
      <main id="main">
        <Hero />
        <About />
        <Ticker />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Activities />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
