import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Instagram, Menu, X } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_DATA } from '@/data/servicesData';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const goToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);

    if (sectionId === 'booking') {
      window.dispatchEvent(new Event('osteo:load-booking'));
      const bookingEl = document.getElementById('booking');
      if (bookingEl) {
        const offsetPosition = bookingEl.offsetTop - 80;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        return;
      }
    }

    if (isHome) {
      const element = document.getElementById(sectionId);
      if (element) {
        const offsetPosition = element.offsetTop - 80;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-smooth px-6 sm:px-8 md:px-12 lg:px-16 py-3.5 ${
        isScrolled ? 'bg-osteo-green/95 shadow-soft backdrop-blur-md' : 'bg-osteo-green'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2.5"
          onClick={() => {
            if (isHome) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <img
            src="/images/eduardo-callejo-logo.webp"
            alt="Eduardo Callejo Osteopatía en Madrid"
            width={44}
            height={44}
            className="h-11 w-11 object-contain"
          />
          <span className="font-serif font-semibold text-white text-base sm:text-lg leading-tight">
            Eduardo Callejo
            <span className="block font-sans text-xs font-normal text-white/85">
              Osteopatía en Madrid
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1" aria-label="Navegación principal">
          <button
            type="button"
            onClick={() => goToSection('about')}
            className="nav-link text-white hover:text-osteo-yellow text-sm font-medium"
          >
            Sobre mí
          </button>

          {/* Dropdown de Especialidades */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-expanded={isDropdownOpen}
              className="nav-link inline-flex items-center gap-1 text-white hover:text-osteo-yellow text-sm font-medium"
            >
              <span>Especialidades</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  isDropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              className={`absolute left-0 top-full pt-2 w-72 transition-all duration-200 ${
                isDropdownOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-1 pointer-events-none'
              }`}
            >
              <div className="bg-white rounded-2xl shadow-medium border border-gray-100 py-2 overflow-hidden">
                {SERVICES_DATA.map((service) => {
                  const active = location.pathname === service.path || location.pathname === `/${service.slug}`;
                  return (
                    <Link
                      key={service.slug}
                      to={service.path}
                      className={`block px-4 py-2.5 text-sm transition-colors ${
                        active
                          ? 'bg-osteo-light-blue text-osteo-dark-blue font-semibold'
                          : 'text-gray-700 hover:bg-osteo-light-gray hover:text-osteo-dark-green'
                      }`}
                    >
                      <span className="block font-medium">{service.navLabel}</span>
                      <span className="block text-xs text-gray-500">{service.priceLabel}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => goToSection('instagram')}
            className="nav-link text-white hover:text-osteo-yellow text-sm font-medium"
          >
            Conoce tu cuerpo
          </button>

          <button
            type="button"
            onClick={() => goToSection('faq')}
            className="nav-link text-white hover:text-osteo-yellow text-sm font-medium"
          >
            Preguntas frecuentes
          </button>

          <button
            type="button"
            onClick={() => goToSection('contact')}
            className="nav-link text-white hover:text-osteo-yellow text-sm font-medium"
          >
            Contacto
          </button>

          <button
            type="button"
            onClick={() => goToSection('booking')}
            className="bg-white text-osteo-dark-green hover:bg-osteo-yellow hover:text-osteo-dark-blue ml-3 px-5 py-2 rounded-full transition-colors font-semibold text-sm shadow-soft"
          >
            Reserva Cita
          </button>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Instagram de Eduardo Callejo Osteopatía"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 rounded-md focus:outline-none"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </button>

        {/* Mobile Navigation */}
        <div
          className={`fixed inset-0 bg-osteo-dark-green z-50 transition-transform duration-300 ease-smooth lg:hidden overflow-y-auto ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex justify-between items-center p-6 border-b border-white/15">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2.5">
              <img
                src="/images/eduardo-callejo-logo.webp"
                alt="Eduardo Callejo Osteopatía"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
              <span className="font-serif font-semibold text-white text-base">
                Eduardo Callejo
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-md focus:outline-none"
              aria-label="Cerrar menú"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          <nav className="flex flex-col space-y-5 p-6" aria-label="Navegación móvil">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="text-lg font-medium text-white hover:text-osteo-yellow transition-colors"
            >
              Inicio
            </Link>

            <div className="border-y border-white/15 py-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-osteo-yellow">
                Especialidades
              </p>
              {SERVICES_DATA.map((service) => (
                <Link
                  key={service.slug}
                  to={service.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-1 text-base text-white/95 hover:text-osteo-yellow transition-colors"
                >
                  {service.navLabel}
                  <span className="ml-2 text-xs text-white/70">({service.priceLabel})</span>
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToSection('about')}
              className="text-left text-lg font-medium text-white hover:text-osteo-yellow transition-colors"
            >
              Sobre mí
            </button>
            <button
              type="button"
              onClick={() => goToSection('instagram')}
              className="text-left text-lg font-medium text-white hover:text-osteo-yellow transition-colors"
            >
              Conoce tu cuerpo
            </button>
            <button
              type="button"
              onClick={() => goToSection('faq')}
              className="text-left text-lg font-medium text-white hover:text-osteo-yellow transition-colors"
            >
              Preguntas frecuentes
            </button>
            <button
              type="button"
              onClick={() => goToSection('contact')}
              className="text-left text-lg font-medium text-white hover:text-osteo-yellow transition-colors"
            >
              Contacto
            </button>

            <button
              type="button"
              onClick={() => goToSection('booking')}
              className="bg-white text-osteo-dark-green hover:bg-osteo-yellow hover:text-osteo-dark-blue px-6 py-3.5 rounded-full text-center text-base font-semibold transition-colors"
            >
              Reserva Cita Online
            </button>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-base font-medium text-white/90 hover:text-osteo-yellow transition-colors pt-2"
            >
              <Instagram className="w-5 h-5" />
              <span>{BUSINESS_INFO.instagramHandle}</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
