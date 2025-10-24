import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MitchIvin XP - Windows XP Portfolio',
  description: 'A Windows XP-style interactive portfolio showcasing design, development, and UI work by Mitch Ivin.',
  keywords: 'Windows XP, Portfolio, Design, Development, UI, UX, Visual Designer, Mitch Ivin',
  authors: [{ name: 'Mitch Ivin', url: 'https://mitchivin.com' }],
  openGraph: {
    title: 'MitchIvin XP',
    description: 'A Windows XP-style interactive portfolio showcasing design and development work.',
    type: 'website',
    siteName: 'MitchIvin XP',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MitchIvin XP',
    description: 'A Windows XP-style interactive portfolio',
  },
  robots: 'index, follow',
  icons: {
    icon: '/images/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no" />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
