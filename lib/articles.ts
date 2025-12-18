export interface Article {
  slug: string
  title: string
  excerpt: string
  content: string
  premium: boolean
  author: string
  publishedAt: string
  tags: string[]
  readTime: string
}

export const articles: Article[] = [
  {
    slug: "getting-started-with-the-new-post",
    title: "Getting Started with The New Post",
    excerpt: "Learn how to make the most of our platform and discover the features available to you.",
    content: `
# Getting Started with The New Post

Welcome to The New Post! This guide will help you understand how our platform works and how you can make the most of your reading experience.

## What is The New Post?

The New Post is a premium content platform that offers high-quality articles on various topics. We believe in providing valuable content while also making it accessible to everyone.

## Our Content Tiers

### Free Articles
Some of our articles are completely free to read. These are marked with a "Free" badge and can be accessed by anyone, no account needed.

### Premium Articles
Premium articles contain exclusive insights and in-depth analysis. To read these:

1. **Without an account**: You'll see a preview and a prompt to sign in
2. **Free account**: You get 3 free premium reads per month
3. **Unlimited subscription**: Read unlimited premium articles

## Getting Your Free Reads

Simply sign up with your GitHub account to get started. Every month, you'll receive 3 complimentary premium article reads. This lets you explore our premium content before deciding to upgrade.

## Why Upgrade?

Our Unlimited plan at $12.99/month gives you:
- Unlimited access to all premium content
- Early access to new articles
- Support quality journalism

We hope you enjoy The New Post!
    `.trim(),
    premium: false,
    author: "Editorial Team",
    publishedAt: "2025-01-15",
    tags: ["guide", "welcome"],
    readTime: "4 min read",
  },
  {
    slug: "the-future-of-ai-in-everyday-life",
    title: "The Future of AI in Everyday Life",
    excerpt: "Explore how artificial intelligence is transforming our daily routines and what to expect in the coming years.",
    content: `
# The Future of AI in Everyday Life

Artificial intelligence is no longer a distant concept from science fiction. It's here, and it's changing how we live, work, and interact with the world around us.

## AI in Your Home

Smart home devices powered by AI are becoming increasingly sophisticated. From thermostats that learn your preferences to refrigerators that can suggest recipes based on their contents, AI is making our homes smarter and more efficient.

### Voice Assistants
Voice assistants have evolved from simple command-response systems to contextual understanding partners. They can now:
- Understand follow-up questions
- Remember previous conversations
- Anticipate your needs based on patterns

## AI in Healthcare

Perhaps nowhere is AI making a bigger impact than in healthcare. Machine learning algorithms are now capable of:
- Detecting diseases earlier than traditional methods
- Personalizing treatment plans
- Predicting potential health issues before they become serious

## AI in Transportation

Self-driving vehicles are just the beginning. AI is optimizing entire transportation networks, reducing congestion, and making travel safer and more efficient.

## What's Next?

The next decade will see AI becoming even more integrated into our lives. The key will be ensuring these technologies remain beneficial, ethical, and accessible to everyone.

---

*This is a premium article. Thank you for being a subscriber!*
    `.trim(),
    premium: true,
    author: "Dr. Sarah Chen",
    publishedAt: "2025-01-18",
    tags: ["technology", "AI", "future"],
    readTime: "6 min read",
  },
  {
    slug: "sustainable-living-practical-tips",
    title: "Sustainable Living: Practical Tips for 2025",
    excerpt: "Simple, actionable steps you can take today to reduce your environmental footprint without sacrificing quality of life.",
    content: `
# Sustainable Living: Practical Tips for 2025

Living sustainably doesn't have to mean giving up modern conveniences. Here are practical tips that make a real difference.

## In the Kitchen

### Reduce Food Waste
- Plan meals for the week before shopping
- Use the "first in, first out" method
- Compost what you can't eat

### Smart Shopping
- Bring reusable bags (keep them in your car)
- Buy in bulk for items you use regularly
- Choose products with minimal packaging

## Energy Efficiency

Small changes in energy usage can have a big impact:

1. **LED lighting**: They use 75% less energy than traditional bulbs
2. **Smart power strips**: Eliminate phantom energy drain
3. **Programmable thermostats**: Save up to 10% on heating/cooling

## Transportation

- Work from home when possible
- Combine errands into single trips
- Consider an electric vehicle for your next purchase

## The Bigger Picture

Individual actions matter, but systemic change is also necessary. Consider:
- Supporting businesses with sustainable practices
- Engaging with local environmental initiatives
- Voting for climate-conscious policies

Every step counts toward a more sustainable future.
    `.trim(),
    premium: false,
    author: "Maya Rodriguez",
    publishedAt: "2025-01-20",
    tags: ["sustainability", "lifestyle", "environment"],
    readTime: "5 min read",
  },
  {
    slug: "mastering-remote-work",
    title: "Mastering Remote Work: Strategies for Success",
    excerpt: "Proven strategies from remote work veterans to help you stay productive, connected, and balanced.",
    content: `
# Mastering Remote Work: Strategies for Success

Remote work has transformed from a perk to a necessity for many. Here's how to excel in this new work environment.

## Setting Up Your Space

Your workspace significantly impacts your productivity:

### The Physical Setup
- Invest in an ergonomic chair and desk
- Ensure proper lighting to reduce eye strain
- Keep your workspace separate from relaxation areas

### Technology Essentials
- Reliable high-speed internet
- Quality webcam and microphone
- Backup power solution (UPS)

## Time Management

Without the structure of an office, self-discipline becomes crucial:

1. **Start with a routine**: Wake up at the same time, get dressed
2. **Time blocking**: Dedicate specific hours to specific tasks
3. **The Pomodoro Technique**: 25 minutes work, 5 minutes break

## Communication Best Practices

Remote work requires intentional communication:

### Async Communication
- Write clear, comprehensive messages
- Use appropriate channels for different message types
- Set expectations for response times

### Video Meetings
- Have an agenda
- Start and end on time
- Leave time for casual conversation

## Avoiding Burnout

The line between work and life can blur. Protect yourself by:
- Setting firm end-of-day boundaries
- Taking regular breaks
- Maintaining social connections outside work

Remote work can be incredibly rewarding when done right. The key is finding what works for you and being willing to adapt.

---

*Premium content: Thank you for reading!*
    `.trim(),
    premium: true,
    author: "James Mitchell",
    publishedAt: "2025-01-22",
    tags: ["work", "productivity", "remote"],
    readTime: "7 min read",
  },
  {
    slug: "understanding-cryptocurrency",
    title: "Understanding Cryptocurrency: A Beginner's Guide",
    excerpt: "A clear, jargon-free introduction to cryptocurrencies and blockchain technology for newcomers.",
    content: `
# Understanding Cryptocurrency: A Beginner's Guide

Cryptocurrency can seem complex, but the basics are simpler than you might think.

## What is Cryptocurrency?

At its core, cryptocurrency is digital money that uses cryptography for security. Unlike traditional currencies, it operates without a central authority like a bank or government.

## How Does It Work?

### Blockchain Technology
Think of a blockchain as a shared, public ledger that records all transactions:
- Each "block" contains transaction data
- Blocks are linked together in a "chain"
- Once added, data cannot be altered

### Decentralization
The key innovation is that this ledger is maintained by many computers worldwide, not one central authority. This makes it:
- Resistant to manipulation
- Transparent and verifiable
- Available 24/7

## Common Cryptocurrencies

1. **Bitcoin (BTC)**: The original, often called "digital gold"
2. **Ethereum (ETH)**: Enables smart contracts and applications
3. **Stablecoins**: Designed to maintain a stable value

## Getting Started Safely

If you're interested in cryptocurrency:
- Start with education before investing
- Only invest what you can afford to lose
- Use reputable exchanges
- Secure your assets properly

## The Future

Cryptocurrency continues to evolve. Whether you invest or not, understanding this technology is increasingly valuable in our digital world.
    `.trim(),
    premium: false,
    author: "Alex Thompson",
    publishedAt: "2025-01-24",
    tags: ["finance", "technology", "crypto"],
    readTime: "5 min read",
  },
  {
    slug: "advanced-investment-strategies",
    title: "Advanced Investment Strategies for Uncertain Times",
    excerpt: "Expert insights on portfolio diversification, risk management, and identifying opportunities in volatile markets.",
    content: `
# Advanced Investment Strategies for Uncertain Times

In volatile markets, having a solid strategy is more important than ever. This guide covers advanced approaches to protect and grow your wealth.

## Understanding Market Cycles

Markets move in cycles. Recognizing where we are in a cycle helps inform decisions:

### Bull Markets
- Characterized by rising prices and optimism
- Opportunities in growth stocks
- Risk: Overextending at the peak

### Bear Markets
- Falling prices and pessimism
- Opportunities in value investing
- Risk: Panic selling at the bottom

## Diversification Strategies

True diversification goes beyond holding different stocks:

### Asset Class Diversification
- Equities (stocks)
- Fixed income (bonds)
- Real estate
- Commodities
- Alternative investments

### Geographic Diversification
- Domestic markets
- International developed markets
- Emerging markets

## Risk Management

### Position Sizing
Never put more than a certain percentage of your portfolio in a single position. Common rules:
- 5% max for individual stocks
- 20% max for any single sector

### Stop Losses
Predetermined exit points limit downside:
- Trailing stops capture gains while limiting losses
- Hard stops provide absolute protection

## Finding Opportunities

In uncertain times, opportunities often hide in:
- Undervalued quality companies
- Sectors poised for recovery
- Companies with strong balance sheets

## The Long View

Remember: time in the market beats timing the market. Focus on:
- Quality over speculation
- Regular contributions
- Long-term goals

---

*This premium article provides general information, not financial advice. Consult a qualified advisor for personal recommendations.*
    `.trim(),
    premium: true,
    author: "Victoria Walsh, CFA",
    publishedAt: "2025-01-25",
    tags: ["finance", "investing", "strategy"],
    readTime: "8 min read",
  },
]

// Helper functions
export function getAllArticles(): Article[] {
  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug)
}

export function getFreeArticles(): Article[] {
  return getAllArticles().filter((article) => !article.premium)
}

export function getPremiumArticles(): Article[] {
  return getAllArticles().filter((article) => article.premium)
}
