import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const highlights = [
  {
    title: 'Sesiones sin prisas (60–75 min)',
    subtitle: 'Tiempo real para valorar, tratar y explicarte cada paso',
  },
  {
    title: 'Enfoque Osteopático Integral',
    subtitle: 'Estructural, visceral y craneal adaptados a tu caso',
  },
  {
    title: 'Consulta en Puerta del Ángel (40€)',
    subtitle: 'Plaza de Santa Cristina 4 · Metro L6 y Madrid Río',
  },
  {
    title: 'Servicio a Domicilio (45€)',
    subtitle: 'Con camilla portátil en Madrid capital',
  },
];

const About = () => {
  const scrollToBooking = () => {
    window.dispatchEvent(new Event('osteo:load-booking'));
    const element = document.getElementById('booking');
    if (element) {
      const offsetPosition = element.offsetTop - 80;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="about" className="section bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <span className="section-subtitle block">Sobre mí</span>
          <h2 className="section-title">Eduardo Callejo</h2>
          <div className="w-16 h-1 bg-osteo-blue mx-auto mt-4 mb-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto">
              <img
                src="/images/eduardo-callejo-osteopata-madrid.webp"
                alt="Eduardo Callejo, osteópata en Madrid en su consulta de Puerta del Ángel"
                width={800}
                height={1200}
                loading="lazy"
                decoding="async"
                className="rounded-2xl shadow-medium w-full h-[460px] sm:h-[520px] object-cover object-top"
              />
              <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-white rounded-xl shadow-soft px-5 py-3.5 border border-gray-100">
                <div className="text-osteo-dark-blue font-serif text-lg font-semibold">
                  Eduardo Callejo
                </div>
                <div className="text-osteo-blue text-sm font-medium">
                  Osteópata en Madrid
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-2xl md:text-3xl font-serif font-semibold text-osteo-dark-blue mb-6">
              Osteopatía cercana y rigurosa para entender y aliviar tu dolor
            </h3>

            <p className="text-gray-700 mb-5 text-base md:text-lg">
              Soy <strong>Eduardo Callejo</strong> y acompaño a personas que buscan entender por qué aparece su dolor y cómo recuperarse de forma duradera. En cada sesión dedico entre 60 y 75 minutos a escuchar tu historia, valorar cómo se mueve tu cuerpo en conjunto y aplicar técnicas manuales respetuosas y adaptadas a ti.
            </p>

            <p className="text-gray-700 mb-6 text-base md:text-lg">
              Paso consulta presencial en <strong>Plaza de Santa Cristina 4 (28011, Madrid)</strong>, en el barrio de <strong>Puerta del Ángel</strong> —justo en la salida del <strong>Metro Puerta del Ángel (Línea 6)</strong> y a pocos minutos caminando de <strong>Madrid Río, Puente de Segovia, Latina y Príncipe Pío</strong>—. Y si tienes dificultad para desplazarte o prefieres la tranquilidad de casa, también realizo{' '}
              <Link
                to="/osteopatia-a-domicilio-madrid/"
                className="text-osteo-dark-green font-semibold underline decoration-osteo-green/60 underline-offset-4 hover:text-osteo-green transition-colors"
              >
                osteopatía a domicilio en Madrid capital con camilla portátil
              </Link>
              .
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item) => (
                <div key={item.title} className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-osteo-light-blue flex items-center justify-center mr-3.5 mt-0.5">
                    <Check className="h-5 w-5 text-osteo-dark-blue" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-sans text-base font-semibold text-osteo-dark-blue mb-0.5">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-600">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToBooking}
                className="btn btn-primary px-8 py-3.5 rounded-full inline-flex items-center gap-2 font-semibold text-base"
              >
                <span>Solicitar Cita</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <Link
                to="/osteopatia-a-domicilio-madrid/"
                className="inline-flex items-center gap-1.5 text-osteo-dark-green hover:text-osteo-green font-medium px-3 py-2 transition-colors"
              >
                <span>Conocer el servicio a domicilio (45€)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
