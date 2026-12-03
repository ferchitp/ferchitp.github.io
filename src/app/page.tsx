import { About } from "@/components/About";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main">
        <Hero />
        <About />
      </main>
    </>
  );
}
