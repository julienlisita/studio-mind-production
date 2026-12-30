# Architecture

This document describes the architecture as implemented. It must be kept in sync with the code. The conventions to follow are in `docs/RULES.md`.

## Summary

- Showcase website: App Router, no database, no authentication, no API routes.
- One server-side mutation: the contact form (server action → email service).
- Tailwind = layout/responsive; CSS files = visual styling.
- One breakpoint: 1081 px (Tailwind `bureau:`, `@media (min-width: 1081px)` in CSS).

## Folders

```
public/                 # Favicons, manifest, social image, images/<theme>/
src/
├── app/                # Routes, layouts, metadata, sitemap, robots, global styles
├── components/         # animations, contact, home, layout, legal, patterns,
│                       # portfolio, pricing, services, studio, ui
├── config/             # site.ts (public URL)
├── data/               # Typed static content (texts, links, images, prices)
├── lib/                # motion, seo, contact rules, quote sentence, media queries
├── screens/            # Page-level UI composition
└── server/services/    # contact.mail, rate-limit, projects (catalogue)
handoff/                # Design handoff (git-ignored, excluded from lint and type checks)
```

The site never reads from `handoff/`: the assets it needs are copied to `public/`.

## Routes

Public routes live under `src/app/(site)/`, which provides the header, main and footer: `/`, `/studio`, `/prestations`, `/realisations`, `/tarifs`, `/contact`, `/mentions-legales`, `/politique-de-confidentialite`. All are prerendered. `app/not-found.tsx` handles unknown URLs.

Each `page.tsx` exports its metadata (`lib/seo.ts`) and renders a `*Screen`. `/realisations` also reads the catalogue (`server/services/projects.server.ts`) and passes it to its screen.

## Contact form

1. `ContactHero` (client) validates with the rules in `lib/contact.ts` and calls the `sendContact` server action (`contact/actions.ts`).
2. The action checks a honeypot field, validates with Zod (same rules, plus length limits) and applies a rate limit.
3. `contact.mail.ts` sends the message through the Brevo HTTP API, escaped, with the visitor as `replyTo`.
4. The action returns `sent`, `invalid` or `failed`. The thank-you state is shown only on `sent`; on failure the typed text is kept.

The rate limit is held in memory, per server instance: on serverless hosting it slows abuse but does not guarantee a limit.

The pricing page hands its sentence to the form through `sessionStorage` (`lib/quote.ts`); the form reads it once and removes it.

## Missing content

`components/ui/Pending.tsx` renders a dashed label in development only (`SHOW_PENDING`). Data files mark unknown values with `pending()`. Production never shows a placeholder.

## Animations

- `Reveal` (fade and translation) and `PhotoReveal` (top-to-bottom clip), with the `useRevealGate` and `useGatedInView` hooks and `MotionProvider` (`MotionConfig reducedMotion="user"`). Content is rendered visible on the server; only elements entirely below the viewport are hidden after mount, then revealed on entry. One animation layer per element.
- A fully clipped image is not lazy-loaded by the browser: `PhotoReveal` leaves 1 px visible.
- Carousels, marquee, mosaic and accordions are CSS transitions driven by component state, and stop under `prefers-reduced-motion`.

## SEO

`config/site.ts` reads `NEXT_PUBLIC_SITE_URL`, used by `app/metadata.ts` (`metadataBase`), `app/sitemap.ts` and `app/robots.ts`. Page `canonical` values are relative paths. `LocalBusinessJsonLd` publishes the studio's address and links.

## Styling

`src/app/globals.css` holds Tailwind directives, design tokens and the shared title classes. Components import their own `.css` file, including when they use the classes of another component (`btn`, `arrow-link`) directly.
