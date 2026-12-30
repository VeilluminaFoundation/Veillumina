# Veillumina Website

Official web presence for **Veillumina** (`veillumina.in` · dev preview at `dev.veillumina.in`), built on the uniform **Next.js `16.5.3` App Router (`output: 'standalone'`)** architecture under `VeilluminaFoundation` within the Innvt ecosystem.

---

## Current Status

Veillumina is currently in **Incubation**. This initial release faithfully presents Veillumina's canonical visual identity (faceted obsidian-and-prismatic butterfly emblem plus dark and light lockups), verified official channels (`veillumina.in`, `support@veillumina.in`, `VeilluminaFoundation`), and hardened standalone container architecture. Product vision and detailed feature specifications will be integrated as official requirements are published.

---

## Architecture & Security Highlights

- **Framework:** Next.js `16.5.3` App Router (`output: 'standalone'`), React `19`, TypeScript strict mode, Tailwind CSS v4.
- **Zero External Runtime Trackers or CDNs:** Self-contained typography and local brand assets with strict Content-Security-Policy (`default-src 'self'`).
- **Container Hardening:** Multi-stage `node:22-alpine` image running as non-root `nextjs:nodejs` (UID/GID `1001`), compatible with read-only rootfs (`cap_drop: [ALL]`, `no-new-privileges:true`) and `/api/health` readiness probes.
- **Post-Quantum Security Standard:** Adheres to the NSA CNSA 2.0 policy in [SECURITY.md](SECURITY.md) and automated `.github/workflows/zero-leak-ci.yml`.

---

## Local Development

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run type-check
npm run lint
npm run build
npm run docker:build
```

---

## License

Licensed under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE) regarding trademark and brand emblem reservations.
