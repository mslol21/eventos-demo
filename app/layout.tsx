import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { PREVIEW_ORIGIN } from '@/lib/seo';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { TopPromotionBanner } from '@/components/layout/TopPromotionBanner';

const sansFont = Plus_Jakarta_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const serifFont = Cormorant_Garamond({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0B2F21',
};

export const metadata: Metadata = {
  metadataBase: new URL(PREVIEW_ORIGIN),
  title: 'SD Eventos | Prévia de site Konnexy',
  description: 'Modelo demonstrativo de site para buffet e eventos, com cardápios, galeria e simulador de orçamento.',
  robots: { index: false, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${sansFont.variable} ${serifFont.variable} font-sans h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#151D19] selection:bg-[#E0631B] selection:text-white">
        <TopPromotionBanner />
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
