const DEFAULT_SITE_URL = 'https://veillumina.in';

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return DEFAULT_SITE_URL;
  }

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return DEFAULT_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();
export const SITE_HOST = new URL(SITE_URL).hostname;
export const IS_PREVIEW_HOST = SITE_HOST.startsWith('dev.');

export const SITE_CONFIG = {
  name: 'Veillumina',
  wordmark: 'VEILLUMINA',
  organization: 'VeilluminaFoundation',
  ecosystem: 'Innvt',
  domain: 'veillumina.in',
  supportEmail: 'support@veillumina.in',
  githubOrgUrl: 'https://github.com/VeilluminaFoundation',
  ecosystemUrl: 'https://innvt.in',
  description:
    'Veillumina — an emerging brand in incubation within the Innvt ecosystem. Official brand identity, security posture, and verified channels.',
} as const;
