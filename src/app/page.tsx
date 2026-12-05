import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import AllSkills from '../components/AllSkills';
import Projects from '../components/Projects';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Page() {
  return (
    <main className="bg-[#030712] text-[#f8fafc] min-h-screen">
      <Hero />
      <About />
      <Experience />
      <AllSkills />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
