import Hero from "@/components/sections/Hero";
import TechMarquee from "@/components/sections/TechMarquee";
import Statement from "@/components/sections/Statement";
import Playground from "@/components/sections/Playground";
import Works from "@/components/sections/Works";
import Certifications from "@/components/sections/Certifications";
import About from "@/components/sections/About";
import Stack from "@/components/sections/Stack";
import Contact from "@/components/sections/Contact";
import { JsonLd, homeJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <TechMarquee />
      <Statement text="Second-year AI & Data Science undergraduate." />
      <Playground />
      <Works />
      <Certifications />
      <About />
      <Stack />
      <Contact />
    </>
  );
}
