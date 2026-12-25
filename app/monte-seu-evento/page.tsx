import { previewMetadata } from '@/lib/seo';
import React from 'react';
import { EventBuilderWizard } from '@/components/event-builder/EventBuilderWizard';

export const metadata = previewMetadata("/monte-seu-evento", "Simulador de orçamento para eventos", "Experimente a montagem de uma estimativa de buffet com quantidade de convidados, cardápio e adicionais. Prévia, não é uma reserva confirmada.");

export default function MonteSeuEventoPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#121815]">
      {/* Editorial Gateway Intro Header */}
      <div className="pt-24 sm:pt-32 pb-4 text-center max-w-3xl mx-auto px-5">
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#C8521A] font-bold block mb-3">
          SIMULADOR DIGITAL • SD EVENTOS
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-[-0.03em] text-[#071E15] mb-4">
          Agora vamos falar sobre a sua festa.
        </h1>
        <p className="text-sm sm:text-base text-[#55635C] font-light leading-relaxed max-w-xl mx-auto">
          Responda às etapas abaixo para simular uma estimativa. O orçamento calculado é indicativo; preço, data e contratação dependem de confirmação.
        </p>
      </div>

      <EventBuilderWizard />
    </div>
  );
}
