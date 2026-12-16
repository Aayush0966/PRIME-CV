import Hero from './Hero';
import Roles from './Roles';
import TemplateShowcase from './TemplateShowcase';
import Features from './Features';
import Faq from './Faq';
import Footer from './Footer';
import './prime.css';

export default function LandingPage() {
  return (
    <div id="top" className="prime-home">
      <main id="main">
        <Hero />
        <Features />
        <div className="bg-muted/60">
          <TemplateShowcase />
        </div>
        <Roles />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
