import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import InstagramSection from '../components/InstagramSection';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import BookingSection from '../components/BookingSection';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { applyClientSEO } from '@/lib/seo';

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    applyClientSEO('/');

    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      if (targetId === 'booking') {
        window.dispatchEvent(new Event('osteo:load-booking'));
      }
      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          const offsetPosition = element.offsetTop - 80;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }, 50);
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <InstagramSection />
        <FAQ />
        <Contact />
        <BookingSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
