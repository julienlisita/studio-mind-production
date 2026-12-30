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
| `BREVO_API_KEY`              | Email sending | Brevo API key; without it, the contact form reports a failure and offers the e-mail address                  |
| `MAIL_SENDER_EMAIL`          | Email sending | Sender address, validated in Brevo                                                                           |
| `CONTACT_NOTIFICATION_EMAIL` | Optional      | Recipient of contact messages (then `ADMIN_NOTIFICATION_EMAIL`, then the studio address in `data/site.ts`)   |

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

## Missing content

Content the studio has not provided yet (prices, artist names, catalogue, legal details…) is never invented. In development it shows as a dashed `[label]`; in production the element is hidden.

- Texts, links, prices and answers: `src/data/`.
- Catalogue: `catalog` in `src/data/portfolio.ts`. While it is empty, production hides the whole catalogue section.

## Before publishing

- Complete the legal notice and privacy policy (`src/screens/LegalNoticeScreen.tsx`, `PrivacyScreen.tsx`). This blocks publication of the contact form.
- Set `NEXT_PUBLIC_SITE_URL` and the email variables, then send a real test message.
- Get the written consent of the people shown in the photos.

See `docs/RULES.md` and `docs/ARCHITECTURE.md`.
