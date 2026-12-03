import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Brain, HeartHandshake, Home } from 'lucide-react';
import { SERVICES_DATA } from '@/data/servicesData';

const iconBySlug: Record<string, JSX.Element> = {
  'osteopatia-estructural-madrid': (
    <Activity className="h-7 w-7 text-osteo-green" aria-hidden="true" />
  ),
  'osteopatia-visceral-madrid': (
    <HeartHandshake className="h-7 w-7 text-osteo-green" aria-hidden="true" />
  ),
  'osteopatia-craneal-atm-madrid': (
    <Brain className="h-7 w-7 text-osteo-green" aria-hidden="true" />
  ),
  'osteopatia-a-domicilio-madrid': (
    <Home className="h-7 w-7 text-osteo-green" aria-hidden="true" />
  ),
};

const Services = () => {
  const scrollToSection = (sectionId: string) => {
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
    <section id="services" className="section bg-osteo-light-gray">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <span className="section-subtitle block">Especialidades y Tarifas</span>
          <h2 className="section-title">Cómo puedo ayudarte</h2>
          <div className="w-16 h-1 bg-osteo-green mx-auto mt-4 mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-700">
            Abordo tu caso de forma global en sesiones individuales de 60 a 75 minutos, tanto en mi consulta de Puerta del Ángel (40€) como a domicilio en Madrid capital (45€).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.slug}
              className="group bg-white rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col"
            >
              <Link to={service.path} className="block relative h-56 overflow-hidden bg-gray-100">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={service.imageWidth}
                  height={service.imageHeight}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-osteo-dark-blue text-xs font-bold px-3.5 py-1.5 rounded-full shadow-soft">
                  {service.priceLabel}
                </span>
              </Link>

              <div className="p-7 flex flex-col flex-grow">
                <div className="w-12 h-12 rounded-xl bg-osteo-light-blue flex items-center justify-center mb-4">
                  {iconBySlug[service.slug]}
                </div>

                <h3 className="text-2xl font-serif font-semibold text-osteo-dark-green mb-3">
                  <Link
                    to={service.path}
                    className="hover:text-osteo-green transition-colors"
                  >
                    {service.cardTitle}
                  </Link>
                </h3>

                <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                  {service.cardDescription}
                </p>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-500">
                    Sesión completa 60–75 min
                  </span>
                  <Link
                    to={service.path}
                    className="inline-flex items-center gap-1.5 font-semibold text-osteo-dark-green group-hover:text-osteo-green group-hover:translate-x-1 transition-all text-sm"
                  >
                    <span>Ver detalles</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <div className="inline-block p-8 rounded-2xl bg-white shadow-soft max-w-2xl">
            <h3 className="text-2xl font-serif font-semibold text-osteo-dark-green mb-3">
              ¿No sabes qué enfoque encaja mejor con tu molestia?
            </h3>
            <p className="text-gray-700 mb-6">
              No necesitas elegir una técnica por adelantado: en la primera visita valoramos todo tu caso e integramos estructural, visceral y craneal según lo que tu cuerpo necesite.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="btn btn-primary px-8 py-3.5 rounded-full inline-flex items-center gap-2 font-semibold"
            >
              <span>Escríbeme y te oriento</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
