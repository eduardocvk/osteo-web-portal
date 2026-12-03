import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppRoutes } from './App';
import { ALL_PRERENDER_ROUTES, getRouteSEO } from './lib/seo';

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
}

export { ALL_PRERENDER_ROUTES, getRouteSEO };

