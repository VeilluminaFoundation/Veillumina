import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.name,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0d0e12',
    theme_color: '#0d0e12',
    icons: [
      {
        src: '/brand/butterfly-emblem-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/brand/butterfly-emblem.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
