import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Home,
  Instagram,
  MapPin,
  Phone,
} from 'lucide-react';
import Header from '@/components/Header';
import BookingSection from '@/components/BookingSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import {
  BUSINESS_INFO,
  INSTAGRAM_POSTS,
  SERVICES_DATA,
  ServicePageData,
} from '@/data/servicesData';
import { applyClientSEO } from '@/lib/seo';

interface ServicePageProps {
  service: ServicePageData;
}

const ServicePage = ({ service }: ServicePageProps) => {
  useEffect(() => {
    applyClientSEO(service.path);
    if (window.location.hash === '#booking') {
      const bookingEl = document.getElementById('booking');
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [service.path]);

  const scrollToBooking = () => {
    window.dispatchEvent(new Event('osteo:load-booking'));
    const element = document.getElementById('booking');
    if (element) {
      const offsetPosition = element.offsetTop - 80;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const relatedPosts = service.relatedPostIds
    .map((id) => INSTAGRAM_POSTS.find((post) => post.id === id))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  const otherServices = SERVICES_DATA.filter((item) => item.slug !== service.slug);
  const isHomeService = service.slug === 'osteopatia-a-domicilio-madrid';

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        {/* Hero con migas de pan */}
        <section className="bg-gradient-to-br from-osteo-dark-green via-osteo-green to-osteo-medium-green pt-28 pb-16 md:pt-32 md:pb-20 text-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
            <nav aria-label="Migas de pan" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-white/85">
                <li>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1 hover:text-osteo-yellow transition-colors"
                  >
                    <Home className="h-4 w-4" aria-hidden="true" />
                    <span>Inicio</span>
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4 text-white/60" />
                </li>
                <li className="font-medium text-white" aria-current="page">
                  {service.breadcrumbLabel}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="inline-block py-1.5 px-4 rounded-full bg-white/15 text-white text-xs sm:text-sm font-semibold tracking-wider mb-5">
                  {service.heroBadge}
                </span>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight mb-6">
                  {service.h1}
                </h1>

                <p className="text-lg md:text-xl text-white/95 leading-relaxed mb-8 max-w-2xl">
                  {service.heroLead}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8">
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="btn bg-white hover:bg-osteo-yellow hover:text-osteo-dark-blue text-osteo-dark-green font-semibold px-7 py-3.5 rounded-full text-base shadow-soft transition-all"
                  >
                    Reservar cita online
                  </button>
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-transparent hover:bg-white/15 text-white border border-white/75 px-7 py-3.5 rounded-full text-base font-medium transition-all"
                  >
                    Consultar por WhatsApp
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm bg-black/15 backdrop-blur-sm rounded-2xl p-4 border border-white/15">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-osteo-yellow flex-shrink-0" aria-hidden="true" />
                    <span>
                      {isHomeService
                        ? 'Madrid capital · 45€ cerrados'
                        : 'Puerta del Ángel · 40€'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-osteo-yellow flex-shrink-0" aria-hidden="true" />
                    <span>
                      {isHomeService
                        ? 'Camilla portátil incluida'
                        : 'A domicilio Madrid · 45€'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-osteo-yellow flex-shrink-0" aria-hidden="true" />
                    <span>Sesión 60–75 min · L-V 16:00–20:30</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-hard border-4 border-white/20 bg-osteo-dark-green/40">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={service.imageWidth}
                    height={service.imageHeight}
                    {...({ fetchpriority: 'high' } as Record<string, string>)}
                    decoding="async"
                    className="w-full max-h-[460px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enfoque en primera persona */}
        <section className="section bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="section-subtitle !text-left block">ENFOQUE OSTEOPÁTICO</span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-osteo-dark-green mb-6">
                {service.approachTitle}
              </h2>
              <div className="space-y-5 text-gray-700 text-base md:text-lg leading-relaxed">
                {service.approachParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5 bg-osteo-light-gray rounded-2xl p-7 border border-gray-200/80 shadow-soft">
              <h3 className="text-xl font-serif font-semibold text-osteo-dark-green mb-4">
                Datos prácticos de tu sesión
              </h3>
              <ul className="space-y-4 text-gray-700 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-osteo-green mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <strong className="text-osteo-dark-blue block">Consulta en Puerta del Ángel (40€)</strong>
                    <span>
                      Plaza de Santa Cristina 4, 28011 Madrid · Junto a Metro Puerta del Ángel (Línea 6, salida Plaza de Santa Cristina) y Madrid Río.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Home className="h-5 w-5 text-osteo-green mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <strong className="text-osteo-dark-blue block">Osteopatía a domicilio en Madrid (45€)</strong>
                    <span>
                      Me desplazo con camilla portátil en Madrid capital (espacio libre necesario aprox. 2 × 1,5 m).{' '}
                      {!isHomeService && (
                        <Link
                          to="/osteopatia-a-domicilio-madrid/"
                          className="text-osteo-dark-green font-medium underline hover:text-osteo-green"
                        >
                          Ver zonas atendidas
                        </Link>
                      )}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-osteo-green mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <strong className="text-osteo-dark-blue block">Duración, horario y pago</strong>
                    <span>
                      Sesiones completas de {BUSINESS_INFO.sessionDuration} · {BUSINESS_INFO.openingHoursText} · Pago en efectivo o Bizum.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-osteo-green mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <strong className="text-osteo-dark-blue block">Contacto directo con Eduardo Callejo</strong>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-osteo-dark-green font-medium hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>{' '}
                    ·{' '}
                    <a
                      href={BUSINESS_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-osteo-dark-green font-medium underline hover:text-osteo-green"
                    >
                      WhatsApp directo
                    </a>
                  </div>
                </li>
              </ul>
            </aside>
          </div>
        </section>

        {/* 4 Indicaciones */}
        <section className="section bg-osteo-light-gray">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="section-subtitle block">CUÁNDO ACUDIR</span>
            <h2 className="section-title">{service.indicationsTitle}</h2>
            <div className="w-16 h-1 bg-osteo-green mx-auto mt-4 mb-5"></div>
            <p className="text-gray-700">{service.indicationsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.indications.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 shadow-soft border border-gray-100 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-osteo-light-blue text-osteo-dark-blue flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                  <CheckCircle2 className="h-5 w-5 text-osteo-green" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-semibold text-osteo-dark-green mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Paso a paso 01 - 02 - 03 */}
        <section className="section bg-white">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="section-subtitle block">PASO A PASO</span>
            <h2 className="section-title">{service.stepsTitle}</h2>
            <div className="w-16 h-1 bg-osteo-green mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.steps.map((step) => (
              <div
                key={step.number}
                className="relative bg-osteo-background rounded-2xl p-7 border border-gray-200/70 shadow-soft"
              >
                <span className="inline-block font-serif text-4xl font-bold text-osteo-green/35 mb-3">
                  {step.number}
                </span>
                <h3 className="text-xl font-serif font-semibold text-osteo-dark-green mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bloque específico de distritos en Osteopatía a domicilio */}
        {service.districts && (
          <section className="section bg-osteo-light-gray">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <span className="section-subtitle block">COBERTURA EN MADRID CAPITAL</span>
              <h2 className="section-title">{service.districts.title}</h2>
              <div className="w-16 h-1 bg-osteo-green mx-auto mt-4 mb-5"></div>
              <p className="text-gray-700">{service.districts.subtitle}</p>
            </div>

            <div className="bg-white border-l-4 border-osteo-green rounded-xl p-6 shadow-soft mb-8 max-w-4xl mx-auto">
              <p className="text-gray-800 font-medium">{service.districts.spaceNote}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.districts.zones.map((zone) => (
                <div
                  key={zone.name}
                  className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100"
                >
                  <h3 className="text-lg font-serif font-semibold text-osteo-dark-green mb-2 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-osteo-green flex-shrink-0" aria-hidden="true" />
                    <span>{zone.name}</span>
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{zone.areas}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Publicaciones divulgativas relacionadas de Instagram */}
        <section className={`section ${service.districts ? 'bg-white' : 'bg-osteo-light-gray'}`}>
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="section-subtitle !text-left block">DIVULGACIÓN RELACIONADA</span>
              <h2 className="section-title !text-left !mb-2">
                Aprende más sobre tu cuerpo
              </h2>
              <p className="text-gray-700 max-w-2xl">
                Publicaciones breves en las que explico de forma visual cómo se relacionan estas molestias en el día a día.
              </p>
            </div>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-osteo-green/30 bg-white px-5 py-2.5 font-medium text-osteo-dark-green shadow-soft hover:border-osteo-green transition-all"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS_INFO.instagramHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.map((post) => (
              <a
                key={post.id}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${post.title}. Ver publicación en Instagram`}
                className="group overflow-hidden rounded-2xl bg-white shadow-soft border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-medium"
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#eee8dc]">
                  <img
                    src={post.image}
                    alt={post.alt}
                    width={600}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-osteo-green">
                      {post.category}
                    </p>
                    <h3 className="!mb-0 font-sans text-lg font-semibold leading-snug text-osteo-text">
                      {post.title}
                    </h3>
                  </div>
                  <span className="mt-0.5 rounded-full bg-osteo-light-gray p-2 text-osteo-dark-green group-hover:bg-osteo-green group-hover:text-white transition-colors">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Aviso divulgativo: La información de esta página y de las publicaciones tiene fines informativos y de educación para la salud; no sustituye un diagnóstico ni una valoración médica individual.
          </p>
        </section>

        {/* FAQs propias con <details> y <summary> nativos */}
        <section className={`section ${service.districts ? 'bg-osteo-light-gray' : 'bg-white'}`}>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="section-subtitle block">DUDAS FRECUENTES</span>
            <h2 className="section-title">Preguntas sobre {service.navLabel.toLowerCase()}</h2>
            <div className="w-16 h-1 bg-osteo-green mx-auto mt-4"></div>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {service.faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-xl border border-gray-200 bg-white shadow-soft overflow-hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-left font-semibold text-lg text-osteo-dark-green hover:bg-osteo-light-gray/60 transition-colors [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-5 w-5 flex-shrink-0 text-osteo-green transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-6 pb-6 pt-2 text-gray-700 space-y-3 border-t border-gray-100">
                  {faq.answer.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Widget de reservas */}
        <BookingSection />

        {/* Enlaces cruzados al resto de servicios */}
        <section className="section bg-white">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="section-subtitle block">OTRAS ESPECIALIDADES</span>
            <h2 className="section-title">También te puedo ayudar con</h2>
            <div className="w-16 h-1 bg-osteo-green mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="group bg-osteo-background hover:bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-soft hover:shadow-medium transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={item.imageWidth}
                    height={item.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="inline-block w-fit text-xs font-semibold bg-osteo-light-blue text-osteo-dark-blue px-3 py-1 rounded-full mb-3">
                    {item.priceLabel}
                  </span>
                  <h3 className="text-xl font-serif font-semibold text-osteo-dark-green mb-2 group-hover:text-osteo-green transition-colors">
                    {item.cardTitle}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 flex-grow">{item.cardDescription}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-osteo-dark-green group-hover:translate-x-1 transition-transform">
                    <span>Ver especialidad</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ServicePage;

