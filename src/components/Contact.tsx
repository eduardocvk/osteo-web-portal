import { useEffect, useRef, useState } from 'react';
import { Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '@/data/servicesData';

const contactInfo = [
  {
    id: 1,
    title: 'Teléfono y WhatsApp',
    detail: BUSINESS_INFO.phoneDisplay,
    subdetail: 'Atención directa por teléfono o WhatsApp',
    href: BUSINESS_INFO.phoneHref,
    icon: <Phone size={22} className="text-osteo-green" aria-hidden="true" />,
  },
  {
    id: 2,
    title: 'Consulta presencial',
    detail: BUSINESS_INFO.fullAddress,
    subdetail: 'Puerta del Ángel · Metro Puerta del Ángel (L6, salida Plaza de Santa Cristina)',
    href: BUSINESS_INFO.googleMapsUrl,
    external: true,
    icon: <MapPin size={22} className="text-osteo-green" aria-hidden="true" />,
  },
  {
    id: 3,
    title: 'Horario de atención',
    detail: BUSINESS_INFO.openingHoursShort,
    subdetail: 'Consulta 40€ · A domicilio en Madrid 45€ (60–75 min)',
    icon: <Clock size={22} className="text-osteo-green" aria-hidden="true" />,
  },
  {
    id: 4,
    title: 'Instagram',
    detail: BUSINESS_INFO.instagramHandle,
    subdetail: 'Divulgación sobre dolor, postura y bienestar',
    href: BUSINESS_INFO.instagramUrl,
    external: true,
    icon: <Instagram size={22} className="text-osteo-green" aria-hidden="true" />,
  },
];

const Contact = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [nextUrl, setNextUrl] = useState<string>(`${BUSINESS_INFO.siteUrl}/`);

  useEffect(() => {
    setNextUrl(window.location.href);
  }, []);

  useEffect(() => {
    if (shouldLoadMap) return;
    const target = mapContainerRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px 0px' }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  return (
    <section id="contact" className="section bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <span className="section-subtitle block">Contacto y Ubicación</span>
          <h2 className="section-title">¿Hablamos?</h2>
          <div className="w-16 h-1 bg-osteo-green mx-auto mt-4 mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-700">
            Estoy en Plaza de Santa Cristina 4 (Puerta del Ángel, junto a Madrid Río y Metro L6) y también me desplazo a domicilio en Madrid capital.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white shadow-medium rounded-2xl overflow-hidden border border-gray-100">
              <div ref={mapContainerRef} className="w-full h-[280px] bg-osteo-light-gray relative">
                {shouldLoadMap ? (
                  <iframe
                    src={BUSINESS_INFO.googleMapsEmbedUrl}
                    width="100%"
                    height="280"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                    title="Mapa de la consulta de Eduardo Callejo en Plaza de Santa Cristina 4, 28011 Madrid"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <MapPin className="h-8 w-8 text-osteo-green mb-2" aria-hidden="true" />
                    <p className="font-semibold text-osteo-dark-green text-sm mb-1">
                      Plaza de Santa Cristina 4, 28011 Madrid
                    </p>
                    <p className="text-xs text-gray-600 mb-3">
                      Barrio de Puerta del Ángel · Metro L6
                    </p>
                    <button
                      type="button"
                      onClick={() => setShouldLoadMap(true)}
                      className="text-xs font-semibold text-osteo-dark-green bg-white px-4 py-2 rounded-full shadow-soft hover:bg-osteo-light-blue transition-colors"
                    >
                      Cargar mapa interactivo
                    </button>
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-serif font-semibold text-osteo-dark-green mb-5">
                  Información de Contacto
                </h3>

                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <div key={item.id} className="flex items-start">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-osteo-light-blue flex items-center justify-center mr-3.5 mt-0.5">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                          {item.title}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="text-gray-800 font-medium hover:text-osteo-green transition-colors block"
                          >
                            {item.detail}
                          </a>
                        ) : (
                          <p className="text-gray-800 font-medium">{item.detail}</p>
                        )}
                        <p className="text-xs text-gray-600 mt-0.5">{item.subdetail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white shadow-medium rounded-2xl p-8 border border-gray-100">
              <h3 className="text-xl font-serif font-semibold text-osteo-dark-green mb-6">
                Envíame un Mensaje
              </h3>

              <form
                className="space-y-6"
                action={`https://formsubmit.co/${BUSINESS_INFO.email}`}
                method="POST"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-osteo-green focus:border-osteo-green transition-all duration-200 outline-none"
                      placeholder="Tu nombre"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-osteo-green focus:border-osteo-green transition-all duration-200 outline-none"
                      placeholder="Tu email"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                    Asunto
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="_subject"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-osteo-green focus:border-osteo-green transition-all duration-200 outline-none"
                    placeholder="Ej.: Consulta lumbar / Cita a domicilio"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-osteo-green focus:border-osteo-green transition-all duration-200 outline-none resize-none"
                    placeholder="Cuéntame brevemente qué molestia tienes y si prefieres consulta en Puerta del Ángel o atención a domicilio"
                    required
                  />
                </div>

                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value={nextUrl} />

                <div>
                  <button
                    type="submit"
                    className="btn btn-primary w-full py-3.5 rounded-lg font-semibold text-base"
                  >
                    Enviar Mensaje
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
