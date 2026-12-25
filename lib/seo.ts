import type { Metadata } from 'next';

// Este endereço é do portfólio Konnexy. Não corresponde ao domínio de terceiros
// anteriormente usado no metadata. Uma implantação comercial exige confirmação.
export const PREVIEW_ORIGIN = 'https://evento.konnexy.com.br';

const socialImage = {
  url: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80',
  width: 1200,
  height: 630,
  alt: 'Imagem ilustrativa de apresentação de buffet',
};

export function previewMetadata(path: string, title: string, description: string): Metadata {
  const fullTitle = `${title} | Prévia Konnexy`;
  const url = new URL(path, PREVIEW_ORIGIN).href;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      url,
      siteName: 'Konnexy — Prévia de Site',
      title: fullTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [socialImage.url],
    },
  };
}
