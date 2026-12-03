import { useEffect, useRef, useState } from 'react';
import { Calendar } from 'lucide-react';

const BookingSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadIframe, setShouldLoadIframe] = useState(false);

  useEffect(() => {
    if (window.location.hash === '#booking') {
      setShouldLoadIframe(true);
      return;
    }

    const handleForceLoad = () => setShouldLoadIframe(true);
    window.addEventListener('osteo:load-booking', handleForceLoad);
    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#booking') {
        setShouldLoadIframe(true);
      }
    });

    const target = containerRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setShouldLoadIframe(true);
      return () => window.removeEventListener('osteo:load-booking', handleForceLoad);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadIframe(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
      window.removeEventListener('osteo:load-booking', handleForceLoad);
    };
  }, []);

  return (
    <section id="booking" className="section bg-osteo-light-gray">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <span className="section-subtitle block">Reservas Online</span>
          <h2 className="section-title">Reserva tu Cita</h2>
          <div className="w-16 h-1 bg-osteo-green mx-auto mt-4 mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-700">
            Elige el día y la hora que mejor te venga de lunes a viernes (16:00–20:30). Consulta en Puerta del Ángel (40€) o sesión a domicilio en Madrid capital (45€).
          </p>
        </div>

        <div
          ref={containerRef}
          className="bg-white shadow-medium rounded-2xl p-4 sm:p-8 border border-gray-100"
        >
          <div className="w-full min-h-[600px] flex items-center justify-center rounded-xl overflow-hidden bg-osteo-background">
            {shouldLoadIframe ? (
              <iframe
                src="/reserva/"
                loading="lazy"
                style={{ width: '100%', height: '800px', border: 'none' }}
                title="Calendario online de reservas — Eduardo Callejo Osteopatía"
                allowFullScreen
              />
            ) : (
              <div className="text-center p-8 max-w-md">
                <Calendar className="h-12 w-12 text-osteo-green mx-auto mb-4" aria-hidden="true" />
                <h3 className="text-xl font-serif font-semibold text-osteo-dark-green mb-2">
                  Calendario de citas disponible
                </h3>
                <p className="text-gray-600 text-sm mb-6">
                  Consulta disponibilidad en tiempo real para reservar tu sesión de 60–75 minutos.
                </p>
                <button
                  type="button"
                  onClick={() => setShouldLoadIframe(true)}
                  className="btn btn-primary px-7 py-3 rounded-full font-semibold"
                >
                  Abrir calendario de reservas
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
