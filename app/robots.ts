import type { MetadataRoute } from 'next';

// Páginas públicas de prévia têm noindex; não bloquear seu rastreamento.
// Administração e APIs não integram o portfólio. Robots não substitui controle de acesso.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] }],
  };
}
