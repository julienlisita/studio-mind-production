# Architecture

This document describes the architecture as implemented. It must be kept in sync with the code. The conventions to follow are in `docs/RULES.md`.

## Summary

- Showcase website: App Router, no database, no authentication, no API routes.
- One server-side mutation: the contact form (server action → email service).
- Tailwind = layout/responsive; CSS files = visual styling.

## Folders

```
public/                 # Favicons, manifest, logos
src/
├── app/                # Routes, layouts, metadata, sitemap, robots, global styles
├── components/         # animations, contact, form, layout, patterns, ui
├── config/             # site.ts (public URL)
├── lib/                # motion.ts, resolveColor.ts
├── screens/            # Page-level UI composition
├── server/services/    # contact.mail.ts
└── utils/              # align.ts
handoff/                # Design handoff (git-ignored, excluded from lint and type checks)
```

## Routes

Public routes live under `src/app/(site)/`, which provides the header, main and footer: `/`, `/contact`, `/thank-you`, `/legal/imprint`, `/legal/privacy`, and the not-found page. `/` currently renders a placeholder, pending the mock-up integration.

## Contact form

1. `ContactForm` submits to the `sendContact` server action (`contact/actions.ts`).
2. The action checks a honeypot field and validates with Zod.
3. `contact.mail.ts` sends the message through the Brevo HTTP API (`BREVO_API_KEY`, `MAIL_SENDER_EMAIL`, `CONTACT_NOTIFICATION_EMAIL` or `ADMIN_NOTIFICATION_EMAIL`).
4. The action redirects to `/thank-you`.

Known limits, to fix during integration: the redirect happens even when sending fails, validation errors are not displayed, user input is not escaped in the HTML email, and there is no rate limiting.

## Animations

Scroll-reveal client components built on Motion (`motion/react`): `Reveal`, `RevealGroup` / `RevealItem`, the `useRevealGate` and `useGatedInView` hooks, and `MotionProvider` (`MotionConfig reducedMotion="user"`, mounted by the site layout). Content is rendered visible on the server; only elements entirely below the viewport are hidden after mount, then revealed on entry. One animation layer per element.

## SEO

`config/site.ts` reads `NEXT_PUBLIC_SITE_URL`, used by `app/metadata.ts` (`metadataBase`), `app/sitemap.ts` and `app/robots.ts`. Page `canonical` values are relative paths.

## Styling

`src/app/globals.css` holds Tailwind directives and design tokens (sources → brand → UI). Components import their own `.css` file.
