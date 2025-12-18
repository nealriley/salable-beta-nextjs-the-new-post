# Build Log

Documenting issues, errors, and resolutions during the POC build.

---

## Session: 2025-12-17

### Error 1: npm naming restriction
**Phase**: 1 - Next.js Scaffold
**Command**: `npx create-next-app@latest . --typescript --tailwind --eslint --no-app --no-src-dir --import-alias "@/*" --yes`
**Error**:
```
Could not create a project called "salable-beta-ai-nextjs-TEMPLATE" because of npm naming restrictions:
    * name can no longer contain capital letters
```
**Resolution**: Created project in temp directory `temp-next-init` and copying files over.

---

### Error 2: tailwind.config.ts not found
**Phase**: 1 - Next.js Scaffold
**Command**: `cp tailwind.config.ts ...`
**Error**: `cp: cannot stat 'tailwind.config.ts': No such file or directory`
**Analysis**: Next.js 16+ with Tailwind v4 doesn't create a separate `tailwind.config.ts` file. Tailwind config is now handled via CSS `@config` directive or inline in `globals.css`.
**Resolution**: Skip copying non-existent config file, Tailwind is configured via CSS.

---

## Observations

### Next.js 16 / Tailwind v4 Changes
- No `tailwind.config.ts` file generated
- Configuration via CSS (`@import "tailwindcss"`)
- Uses `postcss.config.mjs` instead of `.js`
- Uses `eslint.config.mjs` (flat config)

### Files in temp-next-init
```
eslint.config.mjs
next.config.ts
next-env.d.ts
package.json
package-lock.json
postcss.config.mjs
tsconfig.json
pages/
public/
styles/
```

---

### Resolution: Next.js + shadcn setup successful
**Phase**: 1
**Actions taken**:
1. Created Next.js in temp directory due to naming issue
2. Copied files to project directory
3. Updated package.json name to "the-new-post"
4. Ran `npm install` successfully
5. Ran `npx shadcn@latest init -y -d` successfully
6. Adding components: button, card, badge, avatar, dropdown-menu

**Note**: Next.js 16 with Tailwind v4 uses CSS-based config instead of tailwind.config.ts. shadcn v3.6.2 is compatible.

---

## Phase 1 Complete

### Files Created

**Components:**
- `components/ui/button.tsx` - shadcn button
- `components/ui/card.tsx` - shadcn card
- `components/ui/badge.tsx` - shadcn badge
- `components/ui/avatar.tsx` - shadcn avatar
- `components/ui/dropdown-menu.tsx` - shadcn dropdown menu
- `components/header.tsx` - Site header with nav and sign-in button
- `components/footer.tsx` - Site footer
- `components/layout.tsx` - Layout wrapper with header/footer

**Pages:**
- `pages/_app.tsx` - Updated with Geist fonts, Layout wrapper
- `pages/index.tsx` - Homepage with hero, feature cards, CTA

**Lib:**
- `lib/utils.ts` - shadcn cn() utility function

### Current Project Structure
```
the-new-post/
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── avatar.tsx
│   │   └── dropdown-menu.tsx
│   ├── header.tsx
│   ├── footer.tsx
│   └── layout.tsx
├── lib/
│   └── utils.ts
├── pages/
│   ├── _app.tsx
│   ├── _document.tsx
│   └── index.tsx
├── styles/
│   └── globals.css
├── public/
└── [config files]
```

### Dev Server Status
- Running on http://localhost:3000
- PIDs: 69945, 69946, 70076

---

## Upcoming: Phase 2 - NextAuth

### Key Implementation Points

**Files to create:**
- `pages/api/auth/[...nextauth].ts` - NextAuth API route
- `pages/login.tsx` - Login page

**Critical: Session Callback**
Must expose `user.id` in session for Salable `granteeId`:
```typescript
callbacks: {
  session: ({ session, token }) => ({
    ...session,
    user: {
      ...session.user,
      id: token.sub, // GitHub user ID
    },
  }),
}
```

**Environment Variables Required:**
- `AUTH_GITHUB_ID` - ✅ Already in .env.local
- `AUTH_GITHUB_SECRET` - ✅ Already in .env.local
- `NEXTAUTH_SECRET` - ✅ Already in .env.local
- `NEXTAUTH_URL` - ✅ Already in .env.local

**TypeScript: Extend Session Type**
```typescript
// types/next-auth.d.ts
import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
    } & DefaultSession["user"]
  }
}
```

---

## Upcoming: Phase 3 - Article System

### Data Structure
```typescript
// lib/articles.ts
export interface Article {
  slug: string
  title: string
  excerpt: string
  content: string
  premium: boolean  // true = gated, false = free
  author: string
  publishedAt: string
  tags: string[]
}
```

### Sample Articles Needed
- 2-3 free articles (premium: false)
- 3-4 premium articles (premium: true)

### Pages to Create
- `pages/articles/index.tsx` - Article listing with free/premium badges
- `pages/articles/[slug].tsx` - Article detail with gating logic

---

## Upcoming: Phase 4-5 - Salable Integration

### Salable Resources to Create (via API)
1. **Entitlements:**
   - `read_articles` - Base access
   - `unlimited_reading` - Bypasses meter

2. **Meter:**
   - `article_views` - Tracks premium reads

3. **Product:**
   - "The New Post"

4. **Plans:**
   - Free ($0/mo) - `read_articles` entitlement, 3 meter allowance
   - Unlimited ($12.99/mo) - both entitlements

### API Integration Points
```typescript
// lib/salable.ts
const SALABLE_API = "https://beta.salable.app"

// Check entitlements
GET /api/entitlements/check?granteeId={userId}

// Get checkout link
GET /api/plans/{planId}/checkout-link?granteeId=&owner=&successUrl=&cancelUrl=

// Record usage
POST /api/usage/record
```

### Files to Create
- `lib/salable.ts` - API client
- `pages/api/entitlements.ts` - Proxy for entitlement check
- `pages/api/checkout.ts` - Generate checkout links

---

## Phase 2 Complete - Authentication

### Files Created
- `pages/api/auth/[...nextauth].ts` - NextAuth API route with JWT strategy
- `pages/login.tsx` - Login page with GitHub OAuth button
- `types/next-auth.d.ts` - TypeScript augmentation for user.id

### Key Implementation
Session callback exposes user.id for Salable granteeId:
```typescript
callbacks: {
  async session({ session, token }) {
    if (session.user && token.sub) {
      session.user.id = token.sub  // Critical for Salable granteeId
    }
    return session
  }
}
```

---

## Phase 3 Complete - Article System

### Files Created
- `lib/articles.ts` - Article data with 6 sample articles (3 free, 3 premium)
- `pages/articles/index.tsx` - Article listing with free/premium badges
- `pages/articles/[slug].tsx` - Article detail with paywall component
- `components/paywall.tsx` - Paywall component for premium content

### Sample Articles
**Free Articles:**
- `getting-started-with-nextjs`
- `understanding-react-hooks`
- `css-grid-vs-flexbox`

**Premium Articles:**
- `advanced-typescript-patterns`
- `building-scalable-apis`
- `performance-optimization-deep-dive`

---

## Phase 4 Complete - Salable Backend

### Resources Created via Salable API

**Product:**
- ID: `prod_01KCQA857NZ8G2K0XH077XABNF`
- Name: "The New Post"

**Entitlements:**
- `read_articles` - Base article access
- `unlimited_reading` - Bypasses meter limits

**Plans:**
- Free Plan: `plan_01KCQA9F6XR9R1WQSC0672XVWC` ($0/mo)
- Unlimited Plan: `plan_01KCQA9XJZ926DXEMPY1W3ZVWX` ($12.99/mo)

### Error: Slug Conflict
**Issue**: `free_monthly` slug already in use
**Resolution**: Used unique slugs `tnp_free_monthly` and `tnp_unlimited_monthly`

---

## Phase 5 Complete - Salable Frontend Integration

### Files Created
- `lib/salable.ts` - Salable API client (134 lines)
  - `checkEntitlements(granteeId)` - Check user entitlements
  - `getCheckoutLink(planId, granteeId, owner)` - Generate checkout URL
  - `getSubscriptionsForOwner(owner)` - List subscriptions
  - `cancelSubscription(subscriptionId)` - Cancel subscription

- `pages/api/entitlements.ts` - API route for entitlement checks
- `pages/api/checkout.ts` - API route for checkout link generation
- `lib/hooks/useEntitlements.ts` - React hook for entitlements

### Identity Mapping
```typescript
// GitHub user ID as granteeId (B2C pattern)
const granteeId = `github_${session.user.id}`
const owner = `github_${session.user.id}`  // Same for B2C
```

### Local Storage for Free Reads (POC)
- Key: `tnp_premium_reads`
- Tracks which articles have been read
- Resets monthly based on current month string
- Maximum 3 free premium reads per month

---

## Phase 6 Complete - Checkout Flow

### Files Created
- `pages/pricing.tsx` - Pricing page with 2 plans
- `pages/success.tsx` - Post-checkout success page

### Pricing Page Features
- Shows Free ($0/mo) and Unlimited ($12.99/mo) plans
- "Most Popular" badge on Unlimited plan
- Checks current entitlements to show "Current Plan" if subscribed
- Redirects to login if not authenticated
- Initiates Salable checkout flow on plan selection

### Checkout Flow
1. User clicks plan button
2. API call to `/api/checkout` with plan key
3. Backend generates Salable checkout link
4. Redirect to Salable-hosted checkout
5. Return to `/success` on completion

---

## Phase 7 Complete - Webhooks, Dashboard, Polish

### Files Created
- `pages/api/webhook.ts` - Webhook handler (86 lines)
- `pages/dashboard.tsx` - User dashboard (176 lines)
- `pages/account.tsx` - Account settings (130 lines)

### Webhook Handler Features
- Handles: `subscription_created`, `subscription_updated`, `subscription_cancelled`, `usage_recorded`, `receipt_created`
- In-memory event store for demo/debugging
- GET endpoint to view recent events

### Dashboard Features
- Current subscription status (Free/Unlimited badge)
- Premium reads remaining (X/3 or "Unlimited")
- Articles read this month (links to re-read)
- Upgrade CTA for free users
- Quick action buttons

### Account Page Features
- Profile info with avatar
- User ID display (for debugging)
- Current plan display
- Subscription management section
- Sign out functionality

### Build Verification
- `npm run build` passed successfully
- All pages verified working via curl tests

---

## Final Project Structure

```
the-new-post/
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── avatar.tsx
│   │   └── dropdown-menu.tsx
│   ├── header.tsx
│   ├── footer.tsx
│   ├── layout.tsx
│   └── paywall.tsx
├── lib/
│   ├── utils.ts
│   ├── articles.ts
│   ├── salable.ts
│   └── hooks/
│       └── useEntitlements.ts
├── pages/
│   ├── _app.tsx
│   ├── _document.tsx
│   ├── index.tsx
│   ├── login.tsx
│   ├── pricing.tsx
│   ├── success.tsx
│   ├── dashboard.tsx      ← NEW
│   ├── account.tsx        ← NEW
│   ├── api/
│   │   ├── auth/[...nextauth].ts
│   │   ├── entitlements.ts
│   │   ├── checkout.ts
│   │   └── webhook.ts     ← NEW
│   └── articles/
│       ├── index.tsx
│       └── [slug].tsx
├── types/
│   └── next-auth.d.ts
├── styles/
│   └── globals.css
└── [config files]
```

---

## Environment Variables (Complete)

```env
# NextAuth
NEXTAUTH_SECRET=r09yFQn2EgGtARiOmFq7qohCGBRle3VMGNOJN0HWuNA=
NEXTAUTH_URL=http://localhost:3000

# GitHub OAuth
AUTH_GITHUB_ID=Ov23lihX5GPATZFna4Vh
AUTH_GITHUB_SECRET=dcebb76c69d3a2819a451c29f4e2fad1e3b70d20

# Salable
SALABLE_API_KEY=aP0xCID0sFwZGErDfrMuzpgDFusDrjhsjMmiRlZUlJw=
SALABLE_FREE_PLAN_ID=plan_01KCQA9F6XR9R1WQSC0672XVWC
SALABLE_UNLIMITED_PLAN_ID=plan_01KCQA9XJZ926DXEMPY1W3ZVWX
```

---

## Anticipated Issues

1. **shadcn/ui compatibility** - ✅ Resolved - Works with Tailwind v4
2. **NextAuth session callback** - ✅ Resolved - user.id exposed correctly
3. **Meter tracking** - Using local storage for POC (would use Salable meters in production)
4. **Free plan checkout** - ✅ Resolved - Using $0 unitAmount

---

## POC COMPLETE 🎉

**Build Time**: ~14 minutes
**Build Status**: ✅ Successful (`npm run build` passed)

### Testing Instructions

1. Start dev server: `npm run dev`
2. Open http://localhost:3000
3. Browse articles at `/articles`
4. Try reading a premium article (will show paywall)
5. Sign in with GitHub at `/login`
6. Use free reads on premium articles (3/month)
7. Go to `/pricing` and click "Upgrade to Unlimited"
8. Complete checkout with test card: `4242 4242 4242 4242`
9. After checkout, verify unlimited access on premium articles
10. Check `/dashboard` for usage stats
11. View `/account` for profile and subscription info

### Key URLs
- Homepage: http://localhost:3000
- Articles: http://localhost:3000/articles
- Pricing: http://localhost:3000/pricing
- Dashboard: http://localhost:3000/dashboard
- Account: http://localhost:3000/account
- Login: http://localhost:3000/login

### Salable Test Mode
All Salable resources are in TEST mode. Use Stripe test card `4242 4242 4242 4242` for checkout.

---
