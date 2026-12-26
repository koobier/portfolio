import Hero from "@/components/Hero";
import { About, Contact, Manifesto, Process, Work } from "@/components/Sections";

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <Manifesto />
      <Work />
      <Process />
      <About />
      <Contact />
    </main>
  );
}
