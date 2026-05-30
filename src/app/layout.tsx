import type { Metadata } from 'next';
import { Cinzel, Cormorant_Garamond, Playfair_Display, Inter, Poppins, Lato } from 'next/font/google';
import './globals.css';
import { LenisProvider } from '@/components/shared/lenis-provider';

// Configure Google Fonts
const cinzel = Cinzel({
  variable: '--font-cinzel',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const lato = Lato({
  variable: '--font-lato',
  subsets: ['latin'],
  weight: ['100', '300', '400', '700', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "L'Étoile Dorée | Premium Fine Dining Restaurant",
  description: "Experience luxury fine dining like never before at L'Étoile Dorée. Michelin-starred cuisine, premium local ingredients, and an exceptional wine pairing list in a cinematic atmosphere.",
  keywords: ["Fine Dining", "Luxury Restaurant", "Michelin Star", "Gourmet Food", "Reservations", "Wagyu", "Truffles", "L'Étoile Dorée"],
  openGraph: {
    title: "L'Étoile Dorée | Premium Fine Dining Restaurant",
    description: "Experience luxury fine dining like never before at L'Étoile Dorée.",
    url: 'https://letoile-doree.com',
    siteName: "L'Étoile Dorée",
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`
          ${cinzel.variable} 
          ${cormorant.variable} 
          ${playfair.variable} 
          ${inter.variable} 
          ${poppins.variable} 
          ${lato.variable} 
          antialiased 
          bg-luxury-obsidian 
          text-gray-200
        `}
      >
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
