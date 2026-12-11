import Header from './Header';
import Hero from './Hero';
import Roles from './Roles';
import TemplateShowcase from './TemplateShowcase';
import Features from './Features';
import Faq from './Faq';
import Footer from './Footer';

export default function LandingPage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Roles />
        <TemplateShowcase />
        <Features />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
