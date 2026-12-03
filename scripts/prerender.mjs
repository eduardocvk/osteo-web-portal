import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const distSsrDir = path.resolve(rootDir, 'dist-ssr');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadMarkup(seo, { is404 = false } = {}) {
  const lines = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
  ];

  if (is404) {
    lines.push('<meta name="robots" content="noindex, follow" />');
  }

  lines.push(
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`,
    '<meta property="og:locale" content="es_ES" />',
    '<meta property="og:site_name" content="Eduardo Callejo Osteopatía" />',
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`
  );

  if (seo.preloadHeroImage) {
    lines.push(
      '<link rel="preload" as="image" href="/images/osteopatia-madrid-hero.webp" imagesrcset="/images/osteopatia-madrid-hero-mobile.webp 720w, /images/osteopatia-madrid-hero.webp 1067w" imagesizes="100vw" fetchpriority="high" />'
    );
  }

  for (const schema of seo.jsonLd) {
    const safeJson = JSON.stringify(schema).replace(/<\//g, '<\\/');
    lines.push(`<script type="application/ld+json" data-osteo-schema="true">${safeJson}</script>`);
  }

  return lines.join('\n    ');
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryPath = path.join(distSsrDir, 'entry-server.js');
  const { render, getRouteSEO, ALL_PRERENDER_ROUTES } = await import(
    pathToFileURL(ssrEntryPath).href
  );

  for (const route of ALL_PRERENDER_ROUTES) {
    const appHtml = render(route);
    const seo = getRouteSEO(route);
    const headMarkup = buildHeadMarkup(seo);

    const html = template
      .replace(/<!--app-head-start-->[\s\S]*?<!--app-head-end-->/, headMarkup)
      .replace('<!--app-html-->', appHtml);

    const cleanSlug = route.replace(/^\/+|\/+$/g, '');
    const outPath = cleanSlug
      ? path.join(distDir, cleanSlug, 'index.html')
      : path.join(distDir, 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf-8');
    console.log(`[prerender] Generado: ${path.relative(rootDir, outPath)} (${route})`);
  }

  // Generar 404.html estático para GitHub Pages
  const notFoundHtml = render('/404');
  const notFoundSeo = getRouteSEO('/404');
  const notFoundPage = template
    .replace(
      /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/,
      buildHeadMarkup(notFoundSeo, { is404: true })
    )
    .replace('<!--app-html-->', notFoundHtml);

  const notFoundPath = path.join(distDir, '404.html');
  fs.writeFileSync(notFoundPath, notFoundPage, 'utf-8');
  console.log(`[prerender] Generado: ${path.relative(rootDir, notFoundPath)} (/404)`);

  // Limpiar dist-ssr temporal
  fs.rmSync(distSsrDir, { recursive: true, force: true });
  console.log('[prerender] Limpiado directorio temporal dist-ssr');
}

run().catch((err) => {
  console.error('[prerender] Error durante el pre-renderizado:', err);
  process.exit(1);
});

