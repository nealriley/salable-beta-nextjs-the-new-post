# Architecture Documentation

This document describes the technical architecture for building a Next.js application with NextAuth authentication and Salable entitlement-gated features.

---

## Technology Stack Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           FRONTEND (Browser)                            │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────────────────┐   │
│  │    React 18   │  │  shadcn/ui    │  │     Tailwind CSS v4       │   │
│  │  Components   │  │  Components   │  │        Styling            │   │
│  └───────────────┘  └───────────────┘  └───────────────────────────┘   │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │                     next-auth/react (SessionProvider)             │ │
│  │                  useSession() hook for client-side auth           │ │
│  └───────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        NEXT.JS 15 (Pages Router)                        │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │                          pages/                                    │ │
│  │  ├── _app.tsx          (SessionProvider wrapper)                  │ │
│  │  ├── index.tsx         (Public homepage)                          │ │
│  │  ├── login.tsx         (Login page)                               │ │
│  │  ├── dashboard.tsx     (Protected - requires auth)                │ │
│  │  ├── features/                                                     │ │
│  │  │   ├── basic.tsx     (Free tier feature)                        │ │
│  │  │   └── premium.tsx   (Premium entitlement gated)                │ │
│  │  └── api/                                                          │ │
│  │      ├── auth/[...nextauth].ts  (NextAuth API route)              │ │
│  │      ├── entitlements.ts        (Salable entitlement check)       │ │
│  │      └── checkout.ts            (Salable checkout link gen)       │ │
│  └───────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    ▼                               ▼
┌───────────────────────────────┐   ┌───────────────────────────────────┐
│         GitHub OAuth          │   │          Salable Beta API          │
│  ┌─────────────────────────┐  │   │  ┌─────────────────────────────┐  │
│  │  OAuth App credentials  │  │   │  │  /api/entitlements/check    │  │
│  │  - AUTH_GITHUB_ID       │  │   │  │  /api/plans/{id}/checkout   │  │
│  │  - AUTH_GITHUB_SECRET   │  │   │  │  /api/subscriptions         │  │
│  └─────────────────────────┘  │   │  │  /api/webhooks              │  │
│                               │   │  └─────────────────────────────┘  │
│  Callback URL:                │   │                                   │
│  /api/auth/callback/github    │   │  Auth: Bearer <SALABLE_API_KEY>   │
└───────────────────────────────┘   └───────────────────────────────────┘
```

---

## Component Library Reference

### Core Framework

| Component | Version | Purpose | Documentation |
|-----------|---------|---------|---------------|
| **Next.js** | 15.x | React framework with Pages Router | [nextjs.org/docs/pages](https://nextjs.org/docs/pages) |
| **React** | 18.x | UI library (v18 for Pages Router compat) | [react.dev](https://react.dev) |
| **TypeScript** | 5.x | Type safety | [typescriptlang.org](https://www.typescriptlang.org) |

### Authentication

| Component | Version | Purpose | Documentation |
|-----------|---------|---------|---------------|
| **NextAuth.js** | 4.x | Authentication library | [next-auth.js.org](https://next-auth.js.org) |
| **@auth/core** | - | (Not needed - providers come from next-auth) | - |

> **Note on NextAuth versions:** We use v4.x for stable Pages Router support. v5 is still in beta and has [known issues](https://github.com/nextauthjs/next-auth/issues/12217) with `getServerSideProps`. v4's `getServerSession` is battle-tested.

### UI Components

| Component | Version | Purpose | Documentation |
|-----------|---------|---------|---------------|
| **shadcn/ui** | latest | Component library (copied to project) | [ui.shadcn.com](https://ui.shadcn.com) |
| **Tailwind CSS** | 4.x | Utility-first CSS | [tailwindcss.com](https://tailwindcss.com) |
| **Radix UI** | - | Accessible primitives (via shadcn) | [radix-ui.com](https://www.radix-ui.com) |
| **Lucide React** | - | Icons | [lucide.dev](https://lucide.dev) |
| **next-themes** | - | Dark mode support | [github.com/pacocoursey/next-themes](https://github.com/pacocoursey/next-themes) |

### Billing & Entitlements

| Component | Version | Purpose | Documentation |
|-----------|---------|---------|---------------|
| **Salable Beta API** | beta | Subscription & entitlement management | [beta.salable.app/docs](https://beta.salable.app/docs) |

---

## Data Flow Diagrams

### Authentication Flow (GitHub OAuth)

```
┌──────────┐     ┌──────────────────┐     ┌─────────────────┐     ┌────────┐
│  User    │     │   Next.js App    │     │  NextAuth API   │     │ GitHub │
│ Browser  │     │   (Frontend)     │     │    Route        │     │ OAuth  │
└────┬─────┘     └────────┬─────────┘     └────────┬────────┘     └───┬────┘
     │                    │                        │                   │
     │ 1. Click "Sign In" │                        │                   │
     │───────────────────>│                        │                   │
     │                    │                        │                   │
     │                    │ 2. signIn("github")    │                   │
     │                    │───────────────────────>│                   │
     │                    │                        │                   │
     │ 3. Redirect to GitHub OAuth                 │                   │
     │<────────────────────────────────────────────│                   │
     │                                             │                   │
     │ 4. Authorize App   │                        │                   │
     │─────────────────────────────────────────────────────────────────>
     │                                             │                   │
     │ 5. Callback with code                       │                   │
     │<────────────────────────────────────────────────────────────────│
     │                    │                        │                   │
     │ 6. GET /api/auth/callback/github?code=xxx   │                   │
     │────────────────────────────────────────────>│                   │
     │                    │                        │                   │
     │                    │                        │ 7. Exchange code  │
     │                    │                        │──────────────────>│
     │                    │                        │                   │
     │                    │                        │ 8. User profile   │
     │                    │                        │<──────────────────│
     │                    │                        │                   │
     │ 9. Set session cookie, redirect to app      │                   │
     │<────────────────────────────────────────────│                   │
     │                    │                        │                   │
     │ 10. Authenticated! │                        │                   │
     │───────────────────>│                        │                   │
```

### Entitlement Check Flow

```
┌──────────┐     ┌──────────────────┐     ┌─────────────────┐     ┌─────────┐
│  User    │     │   Next.js App    │     │  Next.js API    │     │ Salable │
│ Browser  │     │   (Frontend)     │     │    Route        │     │  Beta   │
└────┬─────┘     └────────┬─────────┘     └────────┬────────┘     └────┬────┘
     │                    │                        │                   │
     │ 1. Visit /features/premium                  │                   │
     │───────────────────>│                        │                   │
     │                    │                        │                   │
     │                    │ 2. getServerSideProps  │                   │
     │                    │    - Get session       │                   │
     │                    │    - Extract user.id   │                   │
     │                    │───────────────────────>│                   │
     │                    │                        │                   │
     │                    │                        │ 3. GET /api/entitlements/check
     │                    │                        │    ?granteeId={user.id}
     │                    │                        │──────────────────>│
     │                    │                        │                   │
     │                    │                        │ 4. Entitlements[] │
     │                    │                        │<──────────────────│
     │                    │                        │                   │
     │                    │ 5. Props with entitlements                 │
     │                    │<───────────────────────│                   │
     │                    │                        │                   │
     │ 6. Render page     │                        │                   │
     │    (show/hide features based on entitlements)                   │
     │<───────────────────│                        │                   │
```

### Checkout Flow

```
┌──────────┐     ┌──────────────────┐     ┌─────────────────┐     ┌─────────┐
│  User    │     │   Next.js App    │     │  Next.js API    │     │ Salable │
│ Browser  │     │   (Frontend)     │     │    Route        │     │  Beta   │
└────┬─────┘     └────────┬─────────┘     └────────┬────────┘     └────┬────┘
     │                    │                        │                   │
     │ 1. Click "Upgrade" │                        │                   │
     │───────────────────>│                        │                   │
     │                    │                        │                   │
     │                    │ 2. POST /api/checkout  │                   │
     │                    │    { planId, userId }  │                   │
     │                    │───────────────────────>│                   │
     │                    │                        │                   │
     │                    │                        │ 3. GET /api/plans/{id}/checkout-link
     │                    │                        │    ?granteeId=&owner=&successUrl=&cancelUrl=
     │                    │                        │──────────────────>│
     │                    │                        │                   │
     │                    │                        │ 4. { checkoutUrl } │
     │                    │                        │<──────────────────│
     │                    │                        │                   │
     │                    │ 5. { url: checkoutUrl }│                   │
     │                    │<───────────────────────│                   │
     │                    │                        │                   │
     │ 6. Redirect to Stripe Checkout              │                   │
     │<───────────────────│                        │                   │
     │                    │                        │                   │
     │ 7. Complete payment (Stripe hosted)         │                   │
     │─────────────────────────────────────────────────────────────────>
     │                    │                        │                   │
     │ 8. Redirect to successUrl                   │                   │
     │<────────────────────────────────────────────────────────────────│
     │                    │                        │                   │
     │ 9. Webhook: subscription_created            │                   │
     │                    │                        │<──────────────────│
```

---

## File Structure (Target)

```
salable-nextjs-app/
├── .env.local                    # Environment variables (gitignored)
├── .salable-key                  # Salable API key (gitignored)
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
├── components.json               # shadcn/ui configuration
├── package.json
│
├── components/
│   ├── ui/                       # shadcn/ui components (auto-generated)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   └── ...
│   ├── layout/
│   │   ├── header.tsx            # Nav with auth state
│   │   └── footer.tsx
│   ├── auth/
│   │   ├── sign-in-button.tsx
│   │   └── user-menu.tsx
│   └── features/
│       ├── entitlement-gate.tsx  # Wrapper for gated content
│       └── upgrade-prompt.tsx    # CTA for non-entitled users
│
├── lib/
│   ├── salable.ts                # Salable API client
│   └── utils.ts                  # shadcn/ui utility (cn function)
│
├── pages/
│   ├── _app.tsx                  # App wrapper with SessionProvider
│   ├── _document.tsx             # Custom document (optional)
│   ├── index.tsx                 # Public homepage
│   ├── login.tsx                 # Login page
│   ├── dashboard.tsx             # Protected dashboard
│   ├── pricing.tsx               # Pricing/plans page
│   ├── success.tsx               # Post-checkout success
│   ├── features/
│   │   ├── index.tsx             # Features overview
│   │   ├── basic.tsx             # Free tier feature
│   │   └── premium.tsx           # Premium-gated feature
│   └── api/
│       ├── auth/
│       │   └── [...nextauth].ts  # NextAuth configuration
│       ├── entitlements.ts       # Check user entitlements
│       ├── checkout.ts           # Generate checkout links
│       └── webhook.ts            # Salable webhook handler
│
├── styles/
│   └── globals.css               # Global styles + Tailwind
│
├── types/
│   └── index.ts                  # TypeScript type definitions
│
├── CLAUDE.md                     # AI agent instructions (Salable)
├── AGENTS.md                     # AI agent instructions (duplicate)
├── ARCHITECTURE.md               # This document
└── README.md                     # Project documentation
```

---

## Environment Variables

```bash
# .env.local (create this file, gitignored)

# NextAuth
AUTH_SECRET=<generate with: openssl rand -base64 32>
NEXTAUTH_URL=http://localhost:3000

# GitHub OAuth
AUTH_GITHUB_ID=<from github.com/settings/developers>
AUTH_GITHUB_SECRET=<from github.com/settings/developers>

# Salable (also stored in .salable-key for CLI tools)
SALABLE_API_KEY=<from beta.salable.app>
```

---

## Key Integration Points

### 1. NextAuth Configuration (`pages/api/auth/[...nextauth].ts`)

```typescript
import NextAuth, { AuthOptions } from "next-auth"
import GithubProvider from "next-auth/providers/github"

export const authOptions: AuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.AUTH_GITHUB_ID!,
      clientSecret: process.env.AUTH_GITHUB_SECRET!,
    }),
  ],
  callbacks: {
    // Include user.id in session for Salable granteeId
    session: ({ session, token }) => ({
      ...session,
      user: {
        ...session.user,
        id: token.sub,
      },
    }),
  },
}

export default NextAuth(authOptions)
```

### 2. Session Provider (`pages/_app.tsx`)

```typescript
import { SessionProvider } from "next-auth/react"
import type { AppProps } from "next/app"

export default function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  return (
    <SessionProvider session={session}>
      <Component {...pageProps} />
    </SessionProvider>
  )
}
```

### 3. Protected Page Pattern (`pages/dashboard.tsx`)

```typescript
import { getServerSession } from "next-auth/next"
import { authOptions } from "./api/auth/[...nextauth]"
import type { GetServerSideProps } from "next"

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context.req, context.res, authOptions)

  if (!session) {
    return { redirect: { destination: "/login", permanent: false } }
  }

  return { props: { session } }
}
```

### 4. Salable Entitlement Check (`lib/salable.ts`)

```typescript
const SALABLE_API_URL = "https://beta.salable.app"

export async function checkEntitlements(granteeId: string) {
  const response = await fetch(
    `${SALABLE_API_URL}/api/entitlements/check?granteeId=${granteeId}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.SALABLE_API_KEY}`,
      },
    }
  )
  return response.json()
}

export async function getCheckoutLink(planId: string, granteeId: string, owner: string) {
  const params = new URLSearchParams({
    granteeId,
    owner,
    successUrl: `${process.env.NEXTAUTH_URL}/success`,
    cancelUrl: `${process.env.NEXTAUTH_URL}/pricing`,
  })

  const response = await fetch(
    `${SALABLE_API_URL}/api/plans/${planId}/checkout-link?${params}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.SALABLE_API_KEY}`,
      },
    }
  )
  return response.json()
}
```

### 5. Entitlement-Gated Page (`pages/features/premium.tsx`)

```typescript
import { getServerSession } from "next-auth/next"
import { authOptions } from "../api/auth/[...nextauth]"
import { checkEntitlements } from "@/lib/salable"
import type { GetServerSideProps } from "next"

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context.req, context.res, authOptions)

  if (!session?.user?.id) {
    return { redirect: { destination: "/login", permanent: false } }
  }

  const { data } = await checkEntitlements(session.user.id)
  const hasPremium = data.entitlements.some(e => e.value === "premium_feature")

  return {
    props: {
      session,
      hasPremium,
      entitlements: data.entitlements,
    }
  }
}
```

---

## Identity Mapping Strategy

| Concept | NextAuth | Salable | Notes |
|---------|----------|---------|-------|
| **User ID** | `session.user.id` (token.sub) | `granteeId` | The individual who uses features |
| **Account/Org** | `session.user.id` | `owner` | Who pays (same as user for B2C) |

For this B2C app, `granteeId` and `owner` will both be the user's ID. In B2B scenarios, `owner` would be an organization ID.

---

## External Resources & Documentation

### Official Documentation

| Resource | URL |
|----------|-----|
| Next.js Pages Router | https://nextjs.org/docs/pages |
| NextAuth.js (v4) | https://next-auth.js.org |
| NextAuth GitHub Provider | https://next-auth.js.org/providers/github |
| shadcn/ui | https://ui.shadcn.com |
| shadcn/ui Next.js Install | https://ui.shadcn.com/docs/installation/next |
| Tailwind CSS | https://tailwindcss.com/docs |
| Salable Beta | https://beta.salable.app/docs |

### GitHub OAuth Setup

1. Go to https://github.com/settings/developers
2. Click "New OAuth App"
3. Set Homepage URL: `http://localhost:3000`
4. Set Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
5. Copy Client ID and Client Secret to `.env.local`

### Local Files

| File | Purpose |
|------|---------|
| `CLAUDE.md` | Comprehensive Salable API documentation for AI agents |
| `openapi.json` | Salable Beta OpenAPI specification |
| `.salable-key` | Salable API key (create manually) |

---

## Development Workflow

### Initial Setup

```bash
# 1. Create Next.js project (or convert existing)
npx create-next-app@latest . --ts --tailwind --eslint --no-app --src-dir=false

# 2. Install NextAuth
npm install next-auth

# 3. Initialize shadcn/ui
npx shadcn@latest init

# 4. Add shadcn components as needed
npx shadcn@latest add button card badge avatar dropdown-menu
```

### Running Locally

```bash
# Start dev server
npm run dev

# For webhook testing, use ngrok
npx ngrok http 3000
```

---

## Security Considerations

1. **API Key Storage**: `.salable-key` and `.env.local` are gitignored
2. **Server-Side Only**: Salable API calls only happen in API routes / getServerSideProps
3. **Session Validation**: Always verify session before entitlement checks
4. **Webhook Verification**: Validate webhook signatures (if provided by Salable)
5. **HTTPS in Production**: Required for OAuth callbacks

---

## Bootstrap Projects & Starter Templates

These repositories provide reference implementations and code patterns we can borrow from:

### Highly Relevant Templates

| Template | Stack | Why It's Useful |
|----------|-------|-----------------|
| [**nextjs/saas-starter**](https://github.com/nextjs/saas-starter) | Next.js + Drizzle + Stripe + shadcn | Official Next.js SaaS template with Stripe billing, role-based access, dashboard patterns |
| [**codersaadi/next-auth5-shadcn**](https://github.com/codersaadi/next-auth5-shadcn) | Next.js + Auth.js v5 + shadcn + Prisma | Full auth solution with RBAC, multi-provider OAuth, email templates |
| [**create-t3-app**](https://github.com/t3-oss/create-t3-app) | Next.js + NextAuth + Prisma + Tailwind + tRPC | The "T3 Stack" - typesafe full-stack starter with NextAuth preconfigured |
| [**yeabnoah/technerd_NextJs_starter_template**](https://github.com/yeabnoah/technerd_NextJs_starter_template) | Next.js + NextAuth + shadcn + Zod | Full-stack starter with authentication and validation |

### Additional References

| Template | Stack | Notes |
|----------|-------|-------|
| [**Kiranism/next-shadcn-dashboard-starter**](https://github.com/Kiranism/next-shadcn-dashboard-starter) | Next.js 16 + shadcn + Clerk | Dashboard UI patterns (uses Clerk, not NextAuth) |
| [**Dinuda/next.js-14-postgres-prisma-shadcn-template**](https://github.com/Dinuda/next.js-14-postgres-prisma-shadcn-template) | Next.js 14 + NextAuth + shadcn + Prisma | Email/password auth with database |
| [**moinulmoin/chadnext**](https://github.com/moinulmoin/chadnext) | Next.js 15 + LuciaAuth + shadcn + Stripe | Full SaaS template (uses Lucia, not NextAuth) |
| [**birobirobiro/awesome-shadcn-ui**](https://github.com/birobirobiro/awesome-shadcn-ui) | - | Curated list of shadcn/ui resources |

### What to Borrow

**From nextjs/saas-starter:**
- Dashboard layout patterns
- Pricing page component structure
- Stripe checkout integration patterns (similar to Salable)
- Middleware-based route protection
- Activity logging approach

**From codersaadi/next-auth5-shadcn:**
- Multi-provider OAuth setup
- RBAC implementation patterns
- Auth-related form components
- Session callback patterns for user ID exposure

**From create-t3-app:**
- NextAuth configuration best practices
- TypeScript patterns for auth
- Environment variable handling
- Project structure conventions

### Documentation Resources

| Resource | URL | Purpose |
|----------|-----|---------|
| Create T3 App Docs | https://create.t3.gg | T3 stack best practices |
| T3 NextAuth Guide | https://create.t3.gg/en/usage/next-auth | NextAuth patterns |
| shadcn Blocks | https://ui.shadcn.com/blocks | Pre-built UI sections |
| shadcn Examples | https://ui.shadcn.com/examples | Full page examples |

---

## Next Steps (Build Order)

1. [ ] Initialize Next.js 15 project with Pages Router
2. [ ] Configure TypeScript and Tailwind CSS
3. [ ] Initialize shadcn/ui
4. [ ] Set up NextAuth with GitHub provider
5. [ ] Create basic page structure (index, login, dashboard)
6. [ ] Implement Salable API client
7. [ ] Create entitlement-gated feature pages
8. [ ] Set up Salable product/plans (via CLAUDE.md workflow)
9. [ ] Implement checkout flow
10. [ ] Add webhook handler
11. [ ] Polish UI with shadcn components
