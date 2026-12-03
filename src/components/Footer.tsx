import { Link } from 'react-router-dom';
import { Clock, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_DATA } from '@/data/servicesData';

const Footer = () => {
  return (
    <footer className="bg-osteo-dark-green text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <img
                src="/images/eduardo-callejo-logo.webp"
                alt="Eduardo Callejo Osteopatía en Madrid"
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 object-contain"
              />
              <div>
                <span className="font-serif text-xl font-semibold block">
                  Eduardo Callejo
                </span>
                <span className="text-sm text-white/80">
                  Osteopatía en Madrid · Puerta del Ángel y a Domicilio
                </span>
              </div>
            </Link>
            <p className="text-white/85 mb-6 max-w-md text-sm sm:text-base leading-relaxed">
              Atención osteopática individualizada en sesiones de 60 a 75 minutos enfocadas en valorar el origen funcional de tu dolor. Consulta en Puerta del Ángel (40€) y osteopatía a domicilio en Madrid capital (45€).
            </p>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-osteo-yellow transition-colors"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS_INFO.instagramHandle}</span>
            </a>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-lg font-serif font-semibold mb-4 text-white">
              Especialidades
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-white/85 hover:text-osteo-yellow transition-colors"
                >
                  Inicio — Osteópata en Madrid
                </Link>
              </li>
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="text-white/85 hover:text-osteo-yellow transition-colors"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-lg font-serif font-semibold mb-4 text-white">
              Consulta y Contacto
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-osteo-light-green mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-white/85">
                  Plaza de Santa Cristina 4, 28011, Madrid
                  <span className="block text-xs text-white/70 mt-0.5">
                    Puerta del Ángel · Metro Puerta del Ángel (L6) · Madrid Río
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-5 w-5 text-osteo-light-green mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-white/85">
                  Lunes a viernes: 16:00 a 20:30
                  <span className="block text-xs text-white/70 mt-0.5">
                    Efectivo o Bizum · 40€ consulta / 45€ domicilio
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-5 w-5 text-osteo-light-green flex-shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-white/85 hover:text-osteo-yellow transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-5 w-5 text-osteo-light-green flex-shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="text-white/85 hover:text-osteo-yellow transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/65 text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} Eduardo Callejo Osteopatía. Todos los derechos reservados.</p>
          <p>Plaza de Santa Cristina 4, 28011 Madrid · Puerta del Ángel</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
