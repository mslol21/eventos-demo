'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import { useSiteData } from '@/lib/useSiteData';

export default function ContatoPage() {
  const { company } = useSiteData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const formatted = `Olá, SD Eventos! Meu nome é ${name} (${phone}).\n\nMensagem: ${
      message || 'Gostaria de conversar sobre buffet a domicílio para meu evento.'
    }`;
    const cleanPhone = company.whatsapp.replace(/\D/g, '');
    const phoneWithCountry = cleanPhone.startsWith('55')
      ? cleanPhone
      : cleanPhone.length === 10 || cleanPhone.length === 11
      ? `55${cleanPhone}`
      : cleanPhone;
    const url = `https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(formatted)}`;

    if (typeof window !== 'undefined') {
      window.open(url, '_blank');
    }
  };

  return (
    <div className="py-16 sm:py-28 bg-[#FAF7F2] text-[#121815]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-16 sm:mb-24">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#C8521A] font-bold mb-3">
            PRÉVIA • CANAIS DE ATENDIMENTO
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal leading-[0.95] tracking-[-0.03em] text-[#071E15] mb-6">
            Planejando uma comemoração especial?
          </h1>
          <p className="text-base sm:text-lg text-[#55635C] font-light leading-relaxed">
            Estamos à disposição para apresentar opções de cardápio, verificar a disponibilidade da sua data e esclarecer qualquer dúvida com agilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Official Channels Column (5 cols) */}
          <div className="lg:col-span-5 bg-[#071E15] text-white p-8 sm:p-12 rounded-3xl shadow-xl space-y-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059] font-medium block mb-2">
                SD EVENTOS
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                Canais de Atendimento
              </h2>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-[#FAF8F5]/80 font-light">
              <div>
                <p className="text-[11px] text-[#C5A059] uppercase tracking-wider font-semibold mb-1">
                  WhatsApp configurado
                </p>
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-xl sm:text-2xl text-white hover:text-[#E0631B] transition-colors block"
                >
                  {company.whatsappFormatted}
                </a>
                <p className="text-[11px] text-[#FAF8F5]/60 mt-0.5">
                  Atendimento direto com a equipe
                </p>
              </div>

              <div>
                <p className="text-[11px] text-[#C5A059] uppercase tracking-wider font-semibold mb-1">
                  Instagram configurado
                </p>
                <a
                  href={company.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white hover:text-[#E0631B] transition-colors flex items-center gap-2"
                >
                  <InstagramIcon className="w-4 h-4 text-[#C8521A]" />
                  <span>{company.instagram}</span>
                </a>
              </div>

              <div>
                <p className="text-[11px] text-[#C5A059] uppercase tracking-wider font-semibold mb-1">
                  Região Atendida
                </p>
                <p className="text-white">
                  {company.serviceArea}
                </p>
              </div>

              <div>
                <p className="text-[11px] text-[#C5A059] uppercase tracking-wider font-semibold mb-1">
                  Horário de Atendimento
                </p>
                <p className="text-white">
                  {company.hours}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <Link
                href="/monte-seu-evento"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#E0631B] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#C44E0F] transition-all"
              >
                <span>Usar simulador de orçamento</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Quick Message Form (7 cols) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-[#E5DFD5] shadow-xs">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#071E15] mb-2">
              Envie uma mensagem direta
            </h2>
            <p className="text-xs sm:text-sm text-[#55635C] font-light mb-8">
              O formulário prepara a conversa no WhatsApp; não confirma reserva ou contratação. Use os seus dados apenas se deseja iniciar contato.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contactName" className="block text-xs font-semibold uppercase tracking-wider text-[#071E15] mb-2">
                  Seu Nome:
                </label>
                <input
                  id="contactName"
                  type="text"
                  required
                  placeholder="Ex: Gabriela Santos"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-[#E5DFD5] text-sm text-[#071E15] focus:outline-none focus:ring-1 focus:ring-[#C8521A]"
                />
              </div>

              <div>
                <label htmlFor="contactPhone" className="block text-xs font-semibold uppercase tracking-wider text-[#071E15] mb-2">
                  WhatsApp com DDD:
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  required
                  placeholder="(11) 99999-9999"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-[#E5DFD5] text-sm text-[#071E15] focus:outline-none focus:ring-1 focus:ring-[#C8521A]"
                />
              </div>

              <div>
                <label htmlFor="contactMessage" className="block text-xs font-semibold uppercase tracking-wider text-[#071E15] mb-2">
                  Mensagem ou Dúvida:
                </label>
                <textarea
                  id="contactMessage"
                  rows={4}
                  placeholder="Conte um pouco sobre o formato do evento, data prevista ou tire suas dúvidas..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-[#E5DFD5] text-sm text-[#071E15] focus:outline-none focus:ring-1 focus:ring-[#C8521A]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#071E15] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#124330] transition-colors flex items-center justify-center gap-2 shadow-md active:scale-[0.99]"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Conversar no WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
