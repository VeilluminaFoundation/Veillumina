import type { MetadataRoute } from 'next';
import { IS_PREVIEW_HOST, SITE_URL } from '@/lib/site-config';

export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW_HOST) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
