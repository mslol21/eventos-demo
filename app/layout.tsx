import type { Metadata, Viewport } from 'next';
import './globals.css';
import { PREVIEW_ORIGIN } from '@/lib/seo';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { TopPromotionBanner } from '@/components/layout/TopPromotionBanner';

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
    <html lang="pt-BR" className="font-sans h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" />
      </head>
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
