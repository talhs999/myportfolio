import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Projects from '../components/Projects';
import AllSkills from '../components/AllSkills';
import Testimonials from '../components/Testimonials';
import ResumeSection from '../components/ResumeSection';
import Footer from '../components/Footer';

export default function Page() {
  return (
    <main className="bg-[#f9f1e7] text-[#090909] min-h-screen">
      <Hero />
      <About />
      <Services />
      <Projects />
      <AllSkills />
      <Testimonials />
      <ResumeSection />
      <Footer />
    </main>
  );
}
