import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Index from './pages/Index';
import ServicePage from './pages/ServicePage';
import NotFound from './pages/NotFound';
import { SERVICES_DATA } from './data/servicesData';

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    {SERVICES_DATA.map((service) => (
      <Route
        key={service.slug}
        path={`/${service.slug}`}
        element={<ServicePage service={service} />}
      />
    ))}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
