import type { Metadata } from 'next';
import React from 'react';

/**
 * Métadonnées de la page
 */
export const metadata: Metadata = {
  title: 'Conversion React en TypeScript - GOMYCODE',
  description: 'Démonstration de la conversion de code React vers TypeScript avec explications détaillées',
  generator: 'Next.js',
  authors: [{ name: 'GOMYCODE' }],
};

/**
 * Props du layout root
 */
interface RootLayoutProps {
  children: React.ReactNode;
}

/**
 * Layout racine de l'application
 * 
 * @param children - Les composants enfants à rendre
 * @returns L'HTML complet de la page
 */
export default function RootLayout({
  children,
}: RootLayoutProps): JSX.Element {
  return (
    <html lang="fr">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75'>⚙️</text></svg>" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
