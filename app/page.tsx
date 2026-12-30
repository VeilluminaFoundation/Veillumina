import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/site-config';

const FOUNDATIONS = [
  {
    kicker: '01 · Visual Duality',
    title: 'Obsidian & Spectrum',
    body: 'Veillumina’s canonical emblem pairs sculpted matte obsidian facets with full-spectrum prismatic refraction, calibrated natively across dark obsidian and warm alabaster surfaces.',
  },
  {
    kicker: '02 · Incubation Status',
    title: 'Architecture Underway',
    body: 'Veillumina is currently in incubation under VeilluminaFoundation within the Innvt ecosystem. Official product specifications and public documentation will be published here once finalized.',
  },
  {
    kicker: '03 · Security Posture',
    title: 'Hardened & Post-Quantum Ready',
    body: 'Engineered on the Innvt standalone Next.js container architecture with strict Content-Security-Policy, non-root execution, zero third-party runtime trackers, and NSA CNSA 2.0 cryptographic governance.',
  },
] as const;

export default function HomePage() {
  return (
    <div id="top">
      {/* Hero Section */}
      <section className="veil-container flex flex-col items-center py-20 text-center md:py-28">
        <div className="status-pill mb-8">
          <span className="status-pill__prism-dot" aria-hidden="true" />
          <span>In Incubation &middot; {SITE_CONFIG.ecosystem} Ecosystem</span>
        </div>

        <div className="emblem-stage mb-6">
          <Image
            src="/brand/butterfly-emblem.png"
            alt="Veillumina geometric butterfly emblem with dark obsidian left wing and full-spectrum prismatic right wing"
            width={512}
            height={512}
            priority
            className="emblem-stage__image"
          />
        </div>

        <h1 className="hero-wordmark mb-5">{SITE_CONFIG.wordmark}</h1>

        <div className="prism-rule mb-7" aria-hidden="true" />

        <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
          {SITE_CONFIG.name} is an emerging brand within the {SITE_CONFIG.ecosystem} ecosystem.
          Official product vision, specifications, and public releases are currently in preparation.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href="#identity" className="btn-primary">
            Explore Brand Identity
          </a>
          <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="btn-secondary">
            Contact {SITE_CONFIG.supportEmail}
          </a>
        </div>
      </section>

      {/* Dual-Surface Canonical Brand Identity Section */}
      <section id="identity" className="veil-container py-16 md:py-20">
        <div className="mb-10 flex flex-col gap-3">
          <span className="section-kicker">Canonical Brand Lockups</span>
          <h2 className="section-title">Designed for Dark &amp; Light Surfaces</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
            Both official master lockups preserve identical geometric balance between shadow and
            prismatic refraction. Use the surface toggle in the header to experience Veillumina in
            either obsidian or warm alabaster.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <figure className="lockup-frame">
            <div className="lockup-frame__media bg-[#141416]">
              <Image
                src="/brand/veillumina-dark.png"
                alt="Veillumina official dark lockup on matte obsidian surface"
                width={1200}
                height={900}
                className="lockup-frame__image"
              />
            </div>
            <figcaption className="lockup-frame__caption">
              <span className="text-sm font-medium text-[var(--text-primary)]">
                Dark Surface Lockup
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">Obsidian Master</span>
            </figcaption>
          </figure>

          <figure className="lockup-frame">
            <div className="lockup-frame__media bg-[#f4f1ec]">
              <Image
                src="/brand/veillumina-light.png"
                alt="Veillumina official light lockup on warm alabaster surface"
                width={1200}
                height={900}
                className="lockup-frame__image"
              />
            </div>
            <figcaption className="lockup-frame__caption">
              <span className="text-sm font-medium text-[var(--text-primary)]">
                Light Surface Lockup
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">Alabaster Master</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Verified Foundations Section */}
      <section id="foundations" className="veil-container py-16 md:py-20">
        <div className="mb-10 flex flex-col gap-3">
          <span className="section-kicker">Verified Foundations</span>
          <h2 className="section-title">Current Architecture &amp; Governance</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {FOUNDATIONS.map((item) => (
            <article key={item.kicker} className="glass-card">
              <span className="section-kicker">{item.kicker}</span>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Verified Channels & Contact Section */}
      <section id="contact" className="veil-container py-16 pb-24 md:py-20 md:pb-28">
        <div className="glass-panel flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex flex-col gap-2">
            <span className="section-kicker">Official Channels</span>
            <h2 className="section-title">Connect With {SITE_CONFIG.name}</h2>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
              For verified inquiries regarding {SITE_CONFIG.name} or {SITE_CONFIG.organization},
              reach out through our official domain mailbox or GitHub organization.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="btn-primary">
              {SITE_CONFIG.supportEmail}
            </a>
            <a
              href={SITE_CONFIG.githubOrgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              GitHub Organization
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
