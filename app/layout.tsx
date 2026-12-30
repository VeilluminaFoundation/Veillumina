import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { IS_PREVIEW_HOST, SITE_CONFIG, SITE_URL } from '@/lib/site-config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.organization}`,
    template: `%s · ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  alternates: {
    canonical: SITE_URL,
  },
  robots: IS_PREVIEW_HOST ? { index: false, follow: false } : { index: true, follow: true },
  icons: {
    icon: [
      { url: '/brand/butterfly-emblem-64.png', sizes: '64x64', type: 'image/png' },
      { url: '/brand/butterfly-emblem-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/brand/butterfly-emblem-192.png', sizes: '192x192', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/brand/veillumina-dark.png',
        width: 1200,
        height: 900,
        alt: 'Veillumina obsidian and prismatic butterfly brand lockup',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    images: ['/brand/veillumina-dark.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0d0e12' },
    { media: '(prefers-color-scheme: light)', color: '#f4f1ec' },
  ],
};

const themeInitScript = `(function(){try{var p=new URLSearchParams(window.location.search).get('theme');if(p==='light'||p==='dark'){document.documentElement.dataset.theme=p;return;}var s=window.localStorage.getItem('veillumina-theme');if(s==='light'||s==='dark'){document.documentElement.dataset.theme=s;return;}var prefersLight=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches;document.documentElement.dataset.theme=prefersLight?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="ambient-backdrop" aria-hidden="true" />
        <div className="relative z-10 flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
