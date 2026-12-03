import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SERVICES_DATA } from '@/data/servicesData';
import { applyClientSEO } from '@/lib/seo';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    applyClientSEO(location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-osteo-background">
      <Header />
      <main className="flex-grow flex items-center justify-center px-6 pt-32 pb-20">
        <div className="max-w-xl w-full bg-white rounded-2xl shadow-soft p-8 sm:p-10 text-center border border-gray-100">
          <span className="inline-block text-sm font-semibold uppercase tracking-wider text-osteo-green mb-2">
            Error 404
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-osteo-dark-green mb-4">
            Página no encontrada
          </h1>
          <p className="text-gray-600 mb-8">
            La dirección que buscas no existe o ha cambiado. Puedes volver al inicio o visitar directamente nuestras especialidades de osteopatía en Madrid:
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {SERVICES_DATA.map((service) => (
              <Link
                key={service.slug}
                to={service.path}
                className="text-sm font-medium bg-osteo-light-blue text-osteo-dark-blue hover:bg-osteo-green hover:text-white px-4 py-2 rounded-full transition-colors"
              >
                {service.navLabel}
              </Link>
            ))}
          </div>

          <Link
            to="/"
            className="btn btn-primary px-8 py-3 rounded-full font-semibold"
          >
            Volver a la página principal
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
