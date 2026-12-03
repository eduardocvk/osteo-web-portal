import { Clock, Home, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'booking') {
      window.dispatchEvent(new Event('osteo:load-booking'));
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetPosition = element.offsetTop - 80;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[88vh] md:min-h-screen flex items-center justify-center pt-28 pb-20 px-6 overflow-hidden bg-osteo-dark-green"
    >
      {/* Imagen LCP prioritaria sin background-attachment fixed ni retrasos de animación */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/osteopatia-madrid-hero.webp"
          srcSet="/images/osteopatia-madrid-hero-mobile.webp 720w, /images/osteopatia-madrid-hero.webp 1067w"
          sizes="100vw"
          width={1067}
          height={1600}
          alt="Sesión de osteopatía en Madrid con Eduardo Callejo"
          {...({ fetchpriority: 'high' } as Record<string, string>)}
          decoding="sync"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-osteo-dark-green/80 via-osteo-dark-green/75 to-osteo-green/80"
          aria-hidden="true"
        />
      </div>

      <div className="container max-w-5xl mx-auto text-center relative z-10">
        <span className="inline-block py-1.5 px-4 rounded-full bg-white/15 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold tracking-wider mb-6 border border-white/20">
          EDUARDO CALLEJO · PUERTA DEL ÁNGEL Y A DOMICILIO
        </span>

        <h1 className="text-white font-serif font-bold mb-6 text-4xl sm:text-5xl md:text-6xl leading-tight">
          Osteópata en Madrid para tratar el{' '}
          <span className="text-osteo-yellow">origen de tu dolor</span>
        </h1>

        <p className="text-white/95 text-lg md:text-xl max-w-2xl mx-auto mb-9 leading-relaxed">
          Valoración global y tratamiento manual personalizado de osteopatía estructural, visceral y craneal para recuperar movilidad, aliviar sobrecargas y volver a sentirte bien en tu día a día.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
          <button
            type="button"
            onClick={() => scrollToSection('booking')}
            className="btn bg-white hover:bg-osteo-yellow hover:text-osteo-dark-blue text-osteo-dark-green font-semibold px-8 py-3.5 rounded-full text-base shadow-medium transition-all duration-300"
          >
            Reserva Consulta Online
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('services')}
            className="btn bg-transparent hover:bg-white/20 text-white border border-white/80 px-8 py-3.5 rounded-full text-base font-medium transition-all duration-300"
          >
            Ver especialidades y tarifas
          </button>
        </div>

        {/* Franja de confianza con datos NAP y precios transparentes */}
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 bg-black/25 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-white text-sm">
          <div className="flex items-center justify-center gap-2 py-1">
            <MapPin className="h-4 w-4 text-osteo-yellow flex-shrink-0" aria-hidden="true" />
            <span>
              Consulta en <strong>Puerta del Ángel · 40€</strong>
            </span>
          </div>
          <Link
            to="/osteopatia-a-domicilio-madrid/"
            className="flex items-center justify-center gap-2 py-1 hover:text-osteo-yellow transition-colors"
          >
            <Home className="h-4 w-4 text-osteo-yellow flex-shrink-0" aria-hidden="true" />
            <span>
              <strong>A domicilio en Madrid · 45€</strong>
            </span>
          </Link>
          <div className="flex items-center justify-center gap-2 py-1">
            <Clock className="h-4 w-4 text-osteo-yellow flex-shrink-0" aria-hidden="true" />
            <span>
              Sesión completa <strong>60–75 min</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-0 right-0 hidden sm:flex justify-center z-10">
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          aria-label="Bajar a la sección Sobre mí"
          className="p-2 rounded-full bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
