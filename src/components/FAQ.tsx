import { ChevronDown } from 'lucide-react';
import { BUSINESS_INFO, HOME_FAQS } from '@/data/servicesData';

const FAQ = () => {
  return (
    <section id="faq" className="section bg-osteo-light-gray">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <span className="section-subtitle block">FAQ</span>
          <h2 className="section-title">Preguntas Frecuentes</h2>
          <div className="w-16 h-1 bg-osteo-green mx-auto mt-4 mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-700">
            Resuelve las dudas más habituales sobre tarifas, ubicación en Puerta del Ángel, servicio a domicilio y desarrollo de las sesiones.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {HOME_FAQS.map((faq, index) => (
            <details
              key={index}
              className="group rounded-xl border border-gray-200 bg-white shadow-soft overflow-hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-left font-semibold text-lg text-osteo-dark-green hover:bg-gray-50 transition-colors [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown
                  className="h-5 w-5 flex-shrink-0 text-osteo-green transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-6 pb-6 pt-2 text-gray-700 space-y-3 border-t border-gray-100">
                {faq.answer.map((paragraph, pIndex) => (
                  <p key={pIndex}>{paragraph}</p>
                ))}
              </div>
            </details>
          ))}
        </div>

        <div className="mt-14 text-center">
          <div className="inline-block p-8 rounded-2xl bg-white shadow-soft">
            <h3 className="text-2xl font-serif font-semibold text-osteo-dark-green mb-3">
              ¿Tienes alguna otra duda sobre tu caso?
            </h3>
            <p className="text-gray-700 mb-6">
              Escríbeme directamente por WhatsApp y te responderé personalmente lo antes posible.
            </p>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              className="btn btn-primary px-8 py-3.5 rounded-full inline-flex items-center font-semibold"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Consultar por WhatsApp</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5 ml-2"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
