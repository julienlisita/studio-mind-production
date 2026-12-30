# Studio Mind Production

Showcase website built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS** and [Motion](https://motion.dev/).

## Setup

Node.js 24 is required.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site builds and runs without any environment variable.

## Environment variables

Define them in a `.env` file (never commit it).

| Variable                     | Required      | Description                                                                                                  |
| ---------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`       | Production    | Public site URL, without trailing slash (canonicals, Open Graph, sitemap, robots); must be set at build time |
| `BREVO_API_KEY`              | Email sending | Brevo API key; without it, emails are skipped and a warning is logged                                        |
| `MAIL_SENDER_EMAIL`          | Email sending | Sender address, validated in Brevo                                                                           |
| `CONTACT_NOTIFICATION_EMAIL` | Email sending | Recipient of contact messages (`ADMIN_NOTIFICATION_EMAIL` is used as a fallback)                             |

## Scripts

| Script         | Description                    |
| -------------- | ------------------------------ |
| `dev`          | Development server (Turbopack) |
| `build`        | Production build               |
| `start`        | Production server              |
| `lint`         | ESLint                         |
| `lint:fix`     | ESLint with auto-fix           |
| `format`       | Prettier: format all files     |
| `check-format` | Prettier: check only           |
| `check-types`  | TypeScript check               |

## Before publishing

- Complete the legal pages (`src/screens/legal/`), which still contain placeholders.
- Add the social image `public/og-image.jpg` (1200×630).
- Set `NEXT_PUBLIC_SITE_URL` and the email variables.

See `docs/RULES.md` and `docs/ARCHITECTURE.md`.
