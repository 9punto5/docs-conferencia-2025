import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import type React from 'react';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Alicia — Product Designer',
  description:
    'Product / UX Content / Product Designer. Diseño productos que funcionan: claros, útiles y medibles.',
  metadataBase: new URL('https://alicia.design'),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-dvh font-sans">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[hsl(var(--text))] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[hsl(var(--bg))]"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
