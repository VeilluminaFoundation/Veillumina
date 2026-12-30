import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/site-config';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="veil-container site-footer__inner">
        <div className="site-footer__brand">
          <Image
            src="/brand/butterfly-emblem-64.png"
            alt=""
            width={26}
            height={26}
            className="site-brand__mark"
          />
          <span className="site-footer__wordmark">{SITE_CONFIG.wordmark}</span>
          <span className="site-footer__divider" aria-hidden="true">
            /
          </span>
          <span className="site-footer__meta">{SITE_CONFIG.domain}</span>
        </div>

        <div className="site-footer__links">
          <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="site-footer__link">
            {SITE_CONFIG.supportEmail}
          </a>
          <a
            href={SITE_CONFIG.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__link"
          >
            {SITE_CONFIG.organization}
          </a>
          <a
            href={SITE_CONFIG.ecosystemUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__link"
          >
            {SITE_CONFIG.ecosystem} Ecosystem
          </a>
        </div>

        <div className="site-footer__legal">
          <span>&copy; 2026 {SITE_CONFIG.organization}</span>
          <span>Apache-2.0 Website Source &middot; NSA CNSA 2.0 Security Standard</span>
        </div>
      </div>
    </footer>
  );
}
