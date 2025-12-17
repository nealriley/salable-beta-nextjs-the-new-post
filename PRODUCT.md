# The New Post - Product Specification

## Product Statement

> **"The New Post helps readers access premium blog content by offering flexible reading options - free samples, pay-per-article tokens, or unlimited subscriptions."**

---

## Business Model

| Aspect | Value |
|--------|-------|
| Type | B2C Content Platform |
| Monetization | Freemium + Usage-based + Subscription |
| Target Customer | Readers seeking premium content |

---

## Identity Mapping

| Concept | Source | Salable Field |
|---------|--------|---------------|
| Who pays | Individual reader | `owner` |
| Who uses | Same person | `granteeId` |

Both `owner` and `granteeId` = user's NextAuth ID (GitHub `token.sub`)

---

## Content Model

### Article Types

| Type | Access | Auth Required | Salable Check |
|------|--------|---------------|---------------|
| **Free Article** | Anyone | No | No |
| **Premium Article** | Gated | Yes | Yes |

### Free Articles
- Always available to everyone (logged in or not)
- No meter consumption
- Used for: introductory content, marketing, SEO
- Marked with `premium: false` in article metadata

### Premium Articles
- Require user to be logged in
- Consume meter allowance (unless Unlimited plan)
- The "good stuff" - in-depth content, exclusives
- Marked with `premium: true` in article metadata

### Access Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    User visits article                       │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
                ┌───────────────────┐
                │  Is article free? │
                └─────────┬─────────┘
                          │
              ┌───────────┴───────────┐
              │                       │
              ▼                       ▼
       ┌─────────────┐         ┌─────────────┐
       │   YES       │         │    NO       │
       │ Show article│         │  (Premium)  │
       └─────────────┘         └──────┬──────┘
                                      │
                                      ▼
                            ┌───────────────────┐
                            │  Is user logged   │
                            │       in?         │
                            └─────────┬─────────┘
                                      │
                          ┌───────────┴───────────┐
                          │                       │
                          ▼                       ▼
                   ┌─────────────┐         ┌─────────────┐
                   │    NO       │         │    YES      │
                   │ Show login  │         └──────┬──────┘
                   │   prompt    │                │
                   └─────────────┘                ▼
                                      ┌───────────────────┐
                                      │ Has unlimited_    │
                                      │ reading?          │
                                      └─────────┬─────────┘
                                                │
                                    ┌───────────┴───────────┐
                                    │                       │
                                    ▼                       ▼
                             ┌─────────────┐         ┌─────────────┐
                             │    YES      │         │    NO       │
                             │Show article │         └──────┬──────┘
                             │(no meter)   │                │
                             └─────────────┘                ▼
                                              ┌───────────────────┐
                                              │ Meter allowance   │
                                              │ remaining > 0?    │
                                              └─────────┬─────────┘
                                                        │
                                            ┌───────────┴───────────┐
                                            │                       │
                                            ▼                       ▼
                                     ┌─────────────┐         ┌─────────────┐
                                     │    YES      │         │    NO       │
                                     │Show article │         │Show upgrade │
                                     │(consume 1)  │         │  prompt     │
                                     └─────────────┘         └─────────────┘
```

---

## Pricing Tiers

### Free Plan
- **Price**: $0/month
- **Articles**: 3 per month
- **Reset**: Monthly (no rollover)
- **Target**: Casual readers, trial users

### Token Pack
- **Price**: $1.99 per token (one-time purchase)
- **Articles**: 1 per token
- **Expiration**: End of calendar month
- **Target**: Occasional readers who want specific articles

### Unlimited Plan
- **Price**: $12.99/month
- **Articles**: Unlimited
- **Target**: Avid readers, power users

---

## Salable Configuration

### Entitlements

| Name | Slug | Description |
|------|------|-------------|
| Read Articles | `read_articles` | Base platform access, ability to view articles |
| Unlimited Reading | `unlimited_reading` | Bypasses article meter limits |

### Meters

| Name | Slug | Description |
|------|------|-------------|
| Article Views | `article_views` | Tracks number of articles consumed |

### Plans Configuration

#### Free Plan
```json
{
  "name": "Free",
  "entitlements": ["read_articles"],
  "lineItems": [{
    "name": "Free Monthly",
    "slug": "free_monthly",
    "priceType": "flat_rate",
    "intervalType": "recurring",
    "billingScheme": "flat_rate",
    "prices": [{
      "defaultCurrency": "USD",
      "interval": "month",
      "intervalCount": 1,
      "currencyOptions": [{"currency": "USD", "unitAmount": 0}]
    }]
  }]
}
```

**Meter Allowance**: 3 `article_views` per billing cycle

#### Unlimited Plan
```json
{
  "name": "Unlimited",
  "entitlements": ["read_articles", "unlimited_reading"],
  "lineItems": [{
    "name": "Unlimited Monthly",
    "slug": "unlimited_monthly",
    "priceType": "flat_rate",
    "intervalType": "recurring",
    "billingScheme": "flat_rate",
    "prices": [{
      "defaultCurrency": "USD",
      "interval": "month",
      "intervalCount": 1,
      "currencyOptions": [{"currency": "USD", "unitAmount": 1299}]
    }]
  }]
}
```

#### Token Pack (Phase 2)
```json
{
  "name": "Article Token",
  "entitlements": ["read_articles"],
  "lineItems": [{
    "name": "Single Token",
    "slug": "single_token",
    "priceType": "flat_rate",
    "intervalType": "one_off",
    "billingScheme": "flat_rate",
    "prices": [{
      "defaultCurrency": "USD",
      "interval": null,
      "intervalCount": null,
      "currencyOptions": [{"currency": "USD", "unitAmount": 199}]
    }]
  }]
}
```

**Effect**: Adds 1 credit to `article_views` meter

---

## Feature Access Logic

```typescript
interface Article {
  slug: string
  title: string
  content: string
  premium: boolean  // true = gated, false = free for all
}

// Check if user can read a specific article
async function canReadArticle(article: Article, userId?: string): Promise<{
  allowed: boolean
  reason?: 'free_article' | 'unlimited' | 'has_allowance' | 'login_required' | 'limit_reached'
}> {
  // Free articles are always accessible
  if (!article.premium) {
    return { allowed: true, reason: 'free_article' }
  }

  // Premium articles require login
  if (!userId) {
    return { allowed: false, reason: 'login_required' }
  }

  const entitlements = await salable.checkEntitlements(userId)

  // Unlimited users can always read premium content
  if (entitlements.includes('unlimited_reading')) {
    return { allowed: true, reason: 'unlimited' }
  }

  // Check meter allowance (free views + tokens)
  const usage = await salable.getMeterUsage(userId, 'article_views')
  if (usage.remaining > 0) {
    return { allowed: true, reason: 'has_allowance' }
  }

  return { allowed: false, reason: 'limit_reached' }
}

// Record article view (only for premium articles, non-unlimited users)
async function recordArticleView(article: Article, userId: string): Promise<void> {
  // Don't track free articles
  if (!article.premium) {
    return
  }

  const entitlements = await salable.checkEntitlements(userId)

  // Don't consume meter for unlimited users
  if (entitlements.includes('unlimited_reading')) {
    return
  }

  await salable.recordUsage(userId, 'article_views', 1)
}
```

---

## User Experience Flows

### Anonymous Visitor
1. Lands on site (homepage or article)
2. Can browse all articles (listing)
3. Can read **free articles** without restriction
4. Clicking a **premium article** shows login prompt
5. "Sign in to read this article" + preview/teaser

### New User (Free Plan)
1. Signs in with GitHub
2. Automatically enrolled in Free plan (3 premium reads/month)
3. Can read all free articles (unlimited)
4. Can read 3 premium articles/month
5. After 3rd premium article, shown upgrade prompt

### Token Purchase
1. User hits premium article limit
2. Clicks "Buy Token" ($1.99)
3. Completes Stripe checkout
4. Token added to account
5. Can read one more premium article

### Unlimited Upgrade
1. User clicks "Go Unlimited" ($12.99/mo)
2. Completes Stripe checkout
3. Gains `unlimited_reading` entitlement
4. Unlimited premium articles, no meter tracking

---

## Implementation Phases

### Phase 1 (MVP)
- [ ] Free plan with 3 article limit
- [ ] Unlimited plan subscription
- [ ] Article view tracking via Salable meter
- [ ] Upgrade prompts when limit reached

### Phase 2 (Tokens)
- [ ] Token purchase flow (one-off)
- [ ] Token balance display
- [ ] Token expiration handling

### Phase 3 (Polish)
- [ ] Usage dashboard for users
- [ ] Email notifications (approaching limit)
- [ ] Annual plan option with discount

---

## Pages Required

| Page | Auth | Purpose |
|------|------|---------|
| `/` | Public | Homepage, marketing, featured articles |
| `/login` | Public | GitHub sign-in |
| `/dashboard` | Protected | User's reading stats, remaining allowance |
| `/articles` | Public | Article listing (shows free/premium badges) |
| `/articles/[slug]` | Conditional | Free articles: public. Premium: auth + entitlement check |
| `/pricing` | Public | Plan comparison |
| `/checkout/success` | Protected | Post-purchase confirmation |
| `/account` | Protected | Manage subscription |

### Article Page Behavior (`/articles/[slug]`)

| Article Type | User State | Behavior |
|--------------|------------|----------|
| Free | Anonymous | Show full article |
| Free | Logged in | Show full article |
| Premium | Anonymous | Show teaser + login CTA |
| Premium | Logged in (has allowance) | Show full article, consume 1 meter |
| Premium | Logged in (unlimited) | Show full article, no meter |
| Premium | Logged in (no allowance) | Show teaser + upgrade CTA |

---

## API Routes Required

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/auth/[...nextauth]` | * | NextAuth handlers |
| `/api/entitlements` | GET | Check user's entitlements |
| `/api/checkout` | POST | Generate Salable checkout link |
| `/api/webhook` | POST | Handle Salable events |
| `/api/usage` | GET | Get user's article view count |
| `/api/usage` | POST | Record article view |
