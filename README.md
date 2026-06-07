# AI Social Tool

AI-powered social media toolkit SaaS starter inspired by easycomment.ai, built with Next.js + TypeScript.

## Included Feature Surface

- **30 tools** across content generation, Instagram workflows, giveaway/engagement, analytics, multi-platform support, and premium operations.
- **Dashboard modules**: tool library, usage history, credits, billing, profile, settings, referrals.
- **Admin modules**: dashboard, users, analytics, moderator panel, settings.
- **Monetization**: freemium credits, paid tiers, pay-as-you-go bundles, Stripe webhook endpoint, referral rewards model.
- **API**: tool execution endpoint, credits endpoint, analytics endpoint, admin endpoint, and self-documenting API docs endpoint.
- **Data stack**: PostgreSQL + Prisma schema for user/accounts/credits/usage/payments/referrals/tickets/campaigns.
- **Validation & UX**: Zod validation, Sonner toast notifications, dark mode via next-themes, loading states.

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS
- Prisma ORM + PostgreSQL
- NextAuth.js v5 credentials baseline
- OpenAI SDK integration layer
- Stripe SDK webhook handling
- PapaParse + SheetJS export helpers
- Recharts-ready analytics module scaffolding

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:3000.

## Key Routes

- `/dashboard`
- `/tools`
- `/tools/[slug]`
- `/credits`
- `/billing`
- `/profile`
- `/settings`
- `/referrals`
- `/usage-history`
- `/admin/dashboard`

## API Routes

- `GET /api/docs`
- `POST /api/tools/:slug`
- `GET /api/credits`
- `GET /api/analytics`
- `GET /api/admin`
- `POST /api/stripe/webhook`
- `GET|POST /api/auth/[...nextauth]`

## Prisma Models

`User`, `CreditsTransaction`, `ToolUsage`, `StripeCustomer`, `Payment`, `AdminUser`, `ApiKey`, `Settings`, `SupportTicket`, `EmailCampaign`, `ReferralCode`, `ToolAnalytics`.

## Notes

- This repository includes a complete production-oriented foundation and routing surface for all requested modules.
- For real platform deployment, connect each tool endpoint to compliant official platform APIs and background jobs.
