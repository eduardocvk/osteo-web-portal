import { useState, useEffect } from 'react';
import { BUSINESS_INFO } from '@/data/servicesData';

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <a
      href={BUSINESS_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-medium transition-all duration-300 ease-smooth ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
      }`}
      aria-label="Contactar con Eduardo Callejo por WhatsApp"
    >
      <img
        src="/lovable-uploads/whatsapp.webp"
        alt="WhatsApp Eduardo Callejo Osteopatía"
        width={64}
        height={64}
        loading="lazy"
        decoding="async"
        className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
      />
    </a>
  );
};

export default WhatsAppButton;
