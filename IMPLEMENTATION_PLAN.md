# Implementation Plan: The New Post

This document outlines the approach and phased plan for building the proof of concept.

---

## Decision Summary

### Scaffolding Approach

| Option | Pros | Cons | Decision |
|--------|------|------|----------|
| `create-next-app` (vanilla) | Simple, minimal deps, full control | Manual setup for auth | **SELECTED** |
| `create-t3-app` | NextAuth preconfigured, tRPC | Adds Prisma, tRPC we don't need | Not selected |
| Clone a starter template | Fast start | May include unwanted patterns | Not selected |

**Rationale**: For a POC, we want minimal dependencies and full control. `create-next-app` with manual additions is the cleanest path. We'll borrow patterns from starter templates without inheriting their complexity.

**Command**:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --no-app --no-src-dir --import-alias "@/*"
```

Flags explained:
- `--typescript`: Type safety
- `--tailwind`: CSS framework (required by shadcn)
- `--eslint`: Code quality
- `--no-app`: Use Pages Router (not App Router)
- `--no-src-dir`: Keep pages/ at root (simpler)
- `--import-alias "@/*"`: Clean imports

---

### Content Storage Approach

| Option | Pros | Cons | Decision |
|--------|------|------|----------|
| Hardcoded in components | Simplest | Messy, hard to update | Not selected |
| TypeScript/JSON data file | Type-safe, easy to edit, good DX | Not a real CMS | **SELECTED** |
| MDX files | Great for blog content | More setup, overkill for POC | Not selected |
| Headless CMS | Production-ready | Way overkill for POC | Not selected |

**Rationale**: A `lib/articles.ts` file with typed article data gives us:
- Full TypeScript support
- Easy to add/edit articles
- Can be swapped for a real data source later
- No additional dependencies

**Example structure**:
```typescript
// lib/articles.ts
export interface Article {
  slug: string
  title: string
  excerpt: string
  content: string
  premium: boolean
  author: string
  publishedAt: string
  tags: string[]
}

export const articles: Article[] = [
  {
    slug: "getting-started",
    title: "Getting Started with The New Post",
    excerpt: "Learn how to make the most of our platform...",
    content: "Full article content here...",
    premium: false, // Free article
    author: "Editorial Team",
    publishedAt: "2025-01-15",
    tags: ["guide", "welcome"]
  },
  {
    slug: "advanced-techniques",
    title: "Advanced Writing Techniques",
    excerpt: "Master the art of compelling content...",
    content: "Full article content here...",
    premium: true, // Premium article - gated
    author: "Jane Smith",
    publishedAt: "2025-01-20",
    tags: ["writing", "advanced"]
  }
]
```

---

### Salable Integration Strategy

| Option | Pros | Cons | Decision |
|--------|------|------|----------|
| Mock first, integrate later | Fast UI iteration | Refactoring needed | Not selected |
| Integrate Salable early | Real data throughout, less refactoring | Slower initial progress | **SELECTED** |

**Rationale**: Setting up Salable early means:
- We're always working with real entitlements/meters
- No mock-to-real transition bugs
- Can test checkout flow as we build
- CLAUDE.md has all the patterns we need

**Salable Build Order** (from CLAUDE.md):
1. Create entitlements (`read_articles`, `unlimited_reading`)
2. Create meter (`article_views`)
3. Create product ("The New Post")
4. Create plans (Free, Unlimited) with line items
5. Register webhook endpoint
6. Test checkout flow

---

## Resources & References

### Official Documentation

| Resource | URL | Use For |
|----------|-----|---------|
| Next.js Pages Router | https://nextjs.org/docs/pages | Routing, SSR, API routes |
| NextAuth.js (v4) | https://next-auth.js.org | Authentication setup |
| NextAuth GitHub Provider | https://next-auth.js.org/providers/github | OAuth config |
| shadcn/ui Installation | https://ui.shadcn.com/docs/installation/next | Component setup |
| shadcn/ui Components | https://ui.shadcn.com/docs/components | Component API |
| shadcn/ui Blocks | https://ui.shadcn.com/blocks | Pre-built sections |
| Tailwind CSS | https://tailwindcss.com/docs | Styling reference |
| Salable Beta Docs | https://beta.salable.app/docs | API reference |

### Starter Templates to Borrow From

| Template | What to Borrow |
|----------|----------------|
| [nextjs/saas-starter](https://github.com/nextjs/saas-starter) | Pricing page layout, dashboard structure, checkout patterns |
| [create-t3-app](https://github.com/t3-oss/create-t3-app) | NextAuth config patterns, env handling |
| [shadcnblocks.com](https://www.shadcnblocks.com/) | Pricing blocks, marketing sections |

### Local Reference Files

| File | Purpose |
|------|---------|
| `CLAUDE.md` | Salable API patterns, curl examples, build order |
| `ARCHITECTURE.md` | System design, data flows, code patterns |
| `PRODUCT.md` | Product spec, pricing tiers, access logic |
| `openapi.json` | Salable API schema |
| `.salable-key` | API key (already present) |

---

## Phased Implementation Plan

### Phase 0: Prerequisites & Setup
**Goal**: Clean slate, all tools ready

| Step | Task | Command/Action |
|------|------|----------------|
| 0.1 | Verify Node.js version | `node --version` (need 18+) |
| 0.2 | Verify .salable-key exists | `cat .salable-key` |
| 0.3 | Set up GitHub OAuth App | github.com/settings/developers |
| 0.4 | Create .env.local template | Manual |
| 0.5 | Clean up old demo files | Remove `server.js`, update `package.json` |

**Deliverable**: Ready to scaffold Next.js

---

### Phase 1: Next.js Scaffold
**Goal**: Running Next.js app with Tailwind + shadcn

| Step | Task | Command/Action |
|------|------|----------------|
| 1.1 | Initialize Next.js | `npx create-next-app@latest . --typescript --tailwind --eslint --no-app --no-src-dir --import-alias "@/*"` |
| 1.2 | Initialize shadcn/ui | `npx shadcn@latest init` |
| 1.3 | Add core components | `npx shadcn@latest add button card badge avatar` |
| 1.4 | Create layout component | `components/layout.tsx` with header/footer |
| 1.5 | Verify dev server | `npm run dev` |

**Deliverable**: Homepage renders with shadcn button

---

### Phase 2: Authentication
**Goal**: GitHub OAuth login working

| Step | Task | Details |
|------|------|---------|
| 2.1 | Install next-auth | `npm install next-auth` |
| 2.2 | Create auth API route | `pages/api/auth/[...nextauth].ts` |
| 2.3 | Configure GitHub provider | Use AUTH_GITHUB_ID/SECRET from .env.local |
| 2.4 | Add SessionProvider | Wrap app in `pages/_app.tsx` |
| 2.5 | Create login page | `pages/login.tsx` |
| 2.6 | Add auth UI components | Sign in button, user menu dropdown |
| 2.7 | Test login flow | Sign in with GitHub, verify session |

**Deliverable**: Can log in with GitHub, session persists

---

### Phase 3: Article System
**Goal**: Free and premium articles display correctly

| Step | Task | Details |
|------|------|---------|
| 3.1 | Create article data | `lib/articles.ts` with 4-6 sample articles |
| 3.2 | Create article helpers | `getArticle()`, `getAllArticles()`, `getFreeArticles()` |
| 3.3 | Build articles list page | `pages/articles/index.tsx` with free/premium badges |
| 3.4 | Build article detail page | `pages/articles/[slug].tsx` |
| 3.5 | Implement access logic | Free: show full. Premium: check auth state |
| 3.6 | Add teaser/paywall UI | Show excerpt + login CTA for gated content |

**Deliverable**: Can browse articles, free ones readable, premium ones show paywall

---

### Phase 4: Salable Backend Setup
**Goal**: Product, plans, entitlements configured in Salable

| Step | Task | Details |
|------|------|---------|
| 4.1 | Audit existing entitlements | Check what already exists |
| 4.2 | Create entitlements | `read_articles`, `unlimited_reading` |
| 4.3 | Create meter | `article_views` |
| 4.4 | Create product | "The New Post" |
| 4.5 | Create Free plan | $0/mo with `read_articles` entitlement |
| 4.6 | Create Unlimited plan | $12.99/mo with both entitlements |
| 4.7 | Record IDs | Save all IDs for frontend integration |

**Deliverable**: Salable dashboard shows product with 2 plans

---

### Phase 5: Salable Frontend Integration
**Goal**: Entitlement checks gate premium content

| Step | Task | Details |
|------|------|---------|
| 5.1 | Create Salable client | `lib/salable.ts` with API helpers |
| 5.2 | Create entitlements API | `pages/api/entitlements.ts` |
| 5.3 | Update article page | Check entitlements server-side |
| 5.4 | Implement meter check | Verify `article_views` allowance |
| 5.5 | Add remaining reads display | Show "2 of 3 articles remaining" |
| 5.6 | Handle no-allowance state | Show upgrade prompt |

**Deliverable**: Premium articles check Salable, show real entitlement state

---

### Phase 6: Checkout Flow
**Goal**: Users can upgrade to Unlimited plan

| Step | Task | Details |
|------|------|---------|
| 6.1 | Create checkout API | `pages/api/checkout.ts` |
| 6.2 | Build pricing page | `pages/pricing.tsx` with plan cards |
| 6.3 | Add upgrade buttons | Generate Salable checkout links |
| 6.4 | Create success page | `pages/success.tsx` |
| 6.5 | Test checkout flow | Use Stripe test card 4242... |
| 6.6 | Verify entitlement granted | Check user now has `unlimited_reading` |

**Deliverable**: Full checkout flow works with test card

---

### Phase 7: Webhook & Polish
**Goal**: Production-ready with webhooks

| Step | Task | Details |
|------|------|---------|
| 7.1 | Create webhook handler | `pages/api/webhook.ts` |
| 7.2 | Register webhook in Salable | Point to ngrok URL for testing |
| 7.3 | Build dashboard page | `pages/dashboard.tsx` with usage stats |
| 7.4 | Add account page | `pages/account.tsx` with subscription management |
| 7.5 | Polish UI | Consistent styling, loading states, error handling |
| 7.6 | Test full flow | Anonymous → Login → Read → Upgrade → Unlimited |

**Deliverable**: Complete POC with all flows working

---

## File Structure (Target State)

```
the-new-post/
├── .env.local                    # Environment variables
├── .salable-key                  # Salable API key
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── components.json               # shadcn config
├── package.json
│
├── components/
│   ├── ui/                       # shadcn components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── avatar.tsx
│   │   └── dropdown-menu.tsx
│   ├── layout.tsx                # Page layout wrapper
│   ├── header.tsx                # Nav with auth state
│   ├── footer.tsx
│   ├── article-card.tsx          # Article preview card
│   ├── premium-badge.tsx         # "Premium" indicator
│   ├── paywall.tsx               # Login/upgrade prompt
│   └── usage-display.tsx         # "X of 3 articles remaining"
│
├── lib/
│   ├── articles.ts               # Article data + helpers
│   ├── salable.ts                # Salable API client
│   ├── auth.ts                   # Auth helpers
│   └── utils.ts                  # shadcn cn() function
│
├── pages/
│   ├── _app.tsx                  # SessionProvider wrapper
│   ├── index.tsx                 # Homepage
│   ├── login.tsx                 # Login page
│   ├── pricing.tsx               # Plan comparison
│   ├── dashboard.tsx             # User dashboard
│   ├── account.tsx               # Subscription management
│   ├── success.tsx               # Post-checkout
│   ├── articles/
│   │   ├── index.tsx             # Article listing
│   │   └── [slug].tsx            # Article detail (gated)
│   └── api/
│       ├── auth/
│       │   └── [...nextauth].ts  # NextAuth
│       ├── entitlements.ts       # Check entitlements
│       ├── checkout.ts           # Generate checkout link
│       └── webhook.ts            # Salable webhooks
│
├── styles/
│   └── globals.css               # Tailwind + custom styles
│
├── types/
│   └── index.ts                  # TypeScript types
│
└── docs/
    ├── CLAUDE.md
    ├── AGENTS.md
    ├── ARCHITECTURE.md
    ├── PRODUCT.md
    └── IMPLEMENTATION_PLAN.md    # This file
```

---

## Environment Variables Required

```bash
# .env.local

# NextAuth
NEXTAUTH_SECRET=<openssl rand -base64 32>
NEXTAUTH_URL=http://localhost:3000

# GitHub OAuth (from github.com/settings/developers)
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=

# Salable
SALABLE_API_KEY=<contents of .salable-key>

# Plan IDs (populated after Phase 4)
SALABLE_FREE_PLAN_ID=
SALABLE_UNLIMITED_PLAN_ID=
```

---

## GitHub OAuth Setup

1. Go to https://github.com/settings/developers
2. Click "New OAuth App"
3. Fill in:
   - **Application name**: The New Post (Dev)
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Click "Register application"
5. Copy **Client ID** → `AUTH_GITHUB_ID`
6. Generate **Client secret** → `AUTH_GITHUB_SECRET`

---

## Success Criteria (POC Complete)

| Criteria | Test |
|----------|------|
| Anonymous can read free articles | Visit `/articles/free-slug` - full content visible |
| Anonymous cannot read premium articles | Visit `/articles/premium-slug` - see login prompt |
| User can log in with GitHub | Click sign in, authorize, redirected back |
| Logged-in user sees 3 free reads | Dashboard shows "3 of 3 premium articles remaining" |
| Logged-in user can read premium article | Visit premium article, content shown, meter decremented |
| User at limit sees upgrade prompt | After 3 reads, see "Upgrade to continue reading" |
| User can complete checkout | Click upgrade, complete Stripe checkout, redirected to success |
| Upgraded user has unlimited access | After checkout, can read any article, no meter |

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| NextAuth session doesn't include user ID | Use session callback to add `token.sub` to session |
| Salable API rate limits | Cache entitlement checks, minimize API calls |
| Meter not tracking correctly | Log all meter operations, test incrementally |
| Stripe test mode issues | Use test card 4242 4242 4242 4242, any future expiry |
| shadcn components conflict | Follow shadcn init prompts exactly, use recommended config |

---

## Estimated Effort

| Phase | Effort | Cumulative |
|-------|--------|------------|
| Phase 0: Prerequisites | Small | Small |
| Phase 1: Next.js Scaffold | Small | Small |
| Phase 2: Authentication | Medium | Medium |
| Phase 3: Article System | Medium | Medium |
| Phase 4: Salable Backend | Medium | Large |
| Phase 5: Salable Frontend | Large | Large |
| Phase 6: Checkout Flow | Medium | Large |
| Phase 7: Polish | Medium | Complete |

---

## Next Steps

1. **Review this plan** - Any adjustments needed?
2. **Set up GitHub OAuth** - Need credentials before Phase 2
3. **Confirm .salable-key is TEST mode** - Avoid production charges
4. **Begin Phase 0** - Prerequisites and cleanup

---

## Commands Quick Reference

```bash
# Phase 1
npx create-next-app@latest . --typescript --tailwind --eslint --no-app --no-src-dir --import-alias "@/*"
npx shadcn@latest init
npx shadcn@latest add button card badge avatar dropdown-menu

# Phase 2
npm install next-auth

# Dev server
npm run dev

# Salable API (via CLAUDE.md patterns)
cat .salable-key | xargs -I{} curl -s "https://beta.salable.app/api/entitlements" -H "Authorization: Bearer {}"
```
