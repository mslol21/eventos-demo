import type { ReactNode } from 'react';
import { previewMetadata } from '@/lib/seo';

export const metadata = previewMetadata("/duvidas", "Perguntas frequentes sobre eventos", "Explore perguntas e respostas de exemplo sobre cardápios, quantidades, montagem e contratação de buffet. Condições sujeitas à confirmação.");

export default function PreviewRouteLayout({ children }: { children: ReactNode }) {
  return children;
}
