import PortfolioWrapper from '@/components/PortfolioWrapper';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Timeline from '@/components/Timeline';
import BeyondTheCode from '@/components/BeyondTheCode';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <PortfolioWrapper>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Timeline />
        <BeyondTheCode />
        <Contact />
      </main>
      <Footer />
    </PortfolioWrapper>
  );
}
