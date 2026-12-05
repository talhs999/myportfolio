import AboutComponent from '../../components/About';
import Footer from '../../components/Footer';

export default function AboutPage() {
  return (
    <div className="pt-20">
      <div className="min-h-[60vh] flex items-center justify-center">
        <AboutComponent />
      </div>
      <Footer />
    </div>
  );
}
