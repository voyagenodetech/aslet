# TESLA® Electric Grand Touring — reservation website starter

A complete Next.js 16 + TypeScript + PostgreSQL project for a premium electric vehicle allocation site. It includes a responsive editorial storefront, three seeded editions, reservation enquiries, visitor attribution, and a Clerk protected operations area.

> **Brand and launch note:** “TESLA” is a placeholder requested for this concept. This is an independent starter project and is not affiliated with, endorsed by, or authorized by Tesla, Inc. Replace the placeholder brand, marks, vehicle claims, imagery and all legal copy before a public launch. Vehicle prices, deposits, availability and performance numbers are illustrative. Have qualified counsel review the business model and every customer facing claim, especially any shareholder or fractional ownership offering.

## What is included

- Responsive homepage inspired by premium electric vehicle product storytelling, with collection, performance, ownership and enquiry sections.
- Three seeded vehicle editions with the requested initial deposit tiers: $75,000, $250,000 and $1,000,000. Prices and all vehicle facts are illustrative.
- Reservation enquiry form for first name, last name, email, phone, country, vehicle and participation preference.
- PostgreSQL storage through Prisma for vehicles, enquiries, visit attribution, editable wallet addresses and settings.
- Clerk sign in, admin access gated by the Clerk user's public metadata role, and an operations page to update vehicle content/pricing, manage wallet addresses, track enquiries/status and inspect recent traffic.
- Crypto payment method configuration. The site does **not** accept, verify or automatically settle crypto payments. It stores an enquiry and shows configured public receiving addresses only with a warning to verify payment details directly with concierge.
- UTM source/medium/campaign capture, referrer host, page path, country header and browser user agent. Raw IP addresses are not stored.
- Privacy and terms draft pages, `.env.example`, a Prisma migration and seed script.

## Requirements

- Node.js 22.13 or newer (the project version is recorded in `.nvmrc`)
- PostgreSQL 14 or newer
- A Clerk application with sign-in enabled

## Local setup

1. Copy `.env.example` to `.env` and set `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, and `CLERK_SECRET_KEY`.
2. Install dependencies: `npm install`.
3. Apply the included schema: `npm run db:deploy`.
4. Generate Prisma Client and insert the three editions: `npm run db:generate` then `npm run db:seed`.
5. Start the site: `npm run dev`; visit `http://localhost:3000`.

For an active local schema editing session, use `npx prisma migrate dev --name change_name`, then commit its migration. Production deployments should run `npm run db:deploy` before the app starts.

For Supabase, use the transaction pooler URL on port `6543` with `pgbouncer=true` as `DATABASE_URL`. Set `DIRECT_URL` to the session pooler URL on port `5432` or a direct database URL for Prisma migrations. See the [Supabase Prisma connection guide](https://supabase.com/docs/guides/database/prisma) for current connection-string formats.

## Configure an administrator

Sign in through `/sign-in`. In the Clerk Dashboard, open the intended user and set **Public metadata** to:

```json
{ "role": "admin" }
```

Sign out and back in to refresh the session, then open `/admin`. Never expose a Clerk secret key in client code. The page and every admin server action independently check the current Clerk user role.

## Configure crypto networks

In `/admin`, add a network label (for example `ETHEREUM`), asset ticker (for example `USDC`) and the public address. Verify that the business controls each address and confirm its network and token contract out of band. The application will show configured addresses after a successful enquiry but never asks for a seed phrase, private key or wallet connection. Remove unused addresses promptly. There is no on-chain payment monitoring or automatic order confirmation.

## Privacy and production checklist

- Replace the example contact email, draft privacy notice and draft terms with reviewed, region-appropriate content.
- Establish consent/notice, purpose, retention and deletion workflows for lead and visitor data. Visitor records include referrer host, campaign data, country and browser user-agent; avoid putting personal data in campaign parameters.
- Apply production database backups, access controls, monitoring, rate limiting/bot protection and secure email delivery. Configure Clerk allowed origins and the production site URL.
- Configure a verified business domain, secure concierge contact channels, payment reconciliation and refund process. Do not describe an enquiry as a paid reservation until a real reviewed payment flow exists.
- Validate all vehicle specs, pricing, delivery claims, refundability, shareholder rights and regulatory disclosures before launch. No investment return is promised by this starter.

## Project map

```text
app/                   Next.js routes, API handlers, legal pages and styles
components/            Site navigation, vehicle art, enquiry form and visit tracker
lib/                   Prisma singleton, vehicle helpers and access checks
prisma/schema.prisma   PostgreSQL schema (Prisma 6.19.3)
prisma/migrations/     Initial SQL migration
prisma/seed.ts         Three illustrative editions
```
