import type { ReactNode } from 'react';
import { previewMetadata } from '@/lib/seo';

export const metadata = previewMetadata("/contato", "Contato e solicitação de orçamento", "Veja a demonstração de canais de atendimento e formulário para preparar uma conversa no WhatsApp. O orçamento depende de confirmação.");

export default function PreviewRouteLayout({ children }: { children: ReactNode }) {
  return children;
}
