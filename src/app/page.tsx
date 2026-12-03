import { About } from "@/components/About";
import { Achievements, Contact, Leadership } from "@/components/Closing";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { Projects } from "@/components/Projects";
import { Research } from "@/components/Research";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <Research />
        <Skills />
        <Projects />
        <Experience />
        <Leadership />
        <Achievements />
      </main>
      <Contact />
    </>
  );
}
