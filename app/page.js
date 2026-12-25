import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import DesignGallery from "@/components/DesignGallery";
import Projects from "@/components/Projects";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <About />
      <Services />
      <DesignGallery />
      <Projects />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
    </PageShell>
  );
}
