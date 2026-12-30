import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import { SITE_CONFIG } from '@/lib/site-config';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="veil-container site-header__inner">
        <Link href="#top" className="site-brand" aria-label={`${SITE_CONFIG.name} home`}>
          <Image
            src="/brand/butterfly-emblem-64.png"
            alt=""
            width={34}
            height={34}
            className="site-brand__mark"
            priority
          />
          <span className="site-brand__wordmark">{SITE_CONFIG.wordmark}</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#identity" className="site-nav__link">
            Identity
          </a>
          <a href="#foundations" className="site-nav__link">
            Foundations
          </a>
          <a href="#contact" className="site-nav__link">
            Contact
          </a>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
