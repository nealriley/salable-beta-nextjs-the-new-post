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
  // ============================================
  // FREE ARTICLES (9 total)
  // ============================================
  {
    slug: "getting-started-with-the-new-post",
    title: "Getting Started with The New Post",
    excerpt: "Learn how to make the most of our platform and discover the features available to you.",
    content: `
# Getting Started with The New Post

Welcome to The New Post! This guide will help you understand how our platform works and how you can make the most of your reading experience.

## What is The New Post?

The New Post is a premium content platform that offers high-quality articles on technology, software engineering, and the future of computing. We curate and create content inspired by the best discussions in the tech community.

## Our Content Tiers

### Free Articles
Some of our articles are completely free to read. These are marked with a "Free" badge and can be accessed by anyone, no account needed. Free articles cover introductory topics and industry news.

### Premium Articles
Premium articles contain exclusive insights and in-depth technical analysis. To read these:

1. **Without an account**: You'll see a preview and a prompt to sign in
2. **Free account**: You get 3 free premium reads per month
3. **Unlimited subscription**: Read unlimited premium articles

## Getting Your Free Reads

Simply sign up with your GitHub account to get started. Every month, you'll receive 3 complimentary premium article reads. This lets you explore our premium content before deciding to upgrade.

## Why Upgrade?

Our Unlimited plan at $12.99/month gives you:
- Unlimited access to all premium content
- Deep technical analysis and tutorials
- Expert insights on industry trends

We hope you enjoy The New Post!
    `.trim(),
    premium: false,
    author: "Editorial Team",
    publishedAt: "2025-01-15",
    tags: ["guide", "welcome"],
    readTime: "3 min read",
  },
  {
    slug: "why-developers-are-mass-migrating-to-rust",
    title: "Why Developers Are Mass Migrating to Rust",
    excerpt: "The systems programming language is experiencing unprecedented adoption. Here's what's driving the shift.",
    content: `
# Why Developers Are Mass Migrating to Rust

Rust has moved from a niche language to a mainstream choice for systems programming. Major companies including Microsoft, Google, Amazon, and Meta have adopted it for critical infrastructure. What's driving this shift?

## The Memory Safety Revolution

Traditional systems languages like C and C++ have powered computing for decades, but they come with a cost: memory safety vulnerabilities. Buffer overflows, use-after-free bugs, and null pointer dereferences account for approximately 70% of security vulnerabilities in major codebases.

Rust eliminates entire classes of bugs at compile time through its ownership system:

- **Ownership**: Each value has a single owner
- **Borrowing**: References must follow strict rules
- **Lifetimes**: The compiler tracks how long references are valid

## Performance Without Compromise

Rust delivers C-level performance without garbage collection pauses. This makes it ideal for:

- Operating system kernels (Linux now accepts Rust)
- Web browsers (Firefox, Chrome components)
- Game engines
- Embedded systems

## The Ecosystem Maturity

Cargo, Rust's package manager, provides a seamless development experience:

\`\`\`bash
cargo new my-project
cargo build
cargo test
cargo publish
\`\`\`

The crates.io ecosystem has grown to over 120,000 packages, covering everything from web frameworks to cryptography.

## Industry Adoption

Notable projects now using Rust:
- **Discord**: Rewrote Go services in Rust for latency improvements
- **Cloudflare**: Rust powers their edge computing platform
- **AWS**: Firecracker microVM is written entirely in Rust
- **Linux kernel**: Rust is now a supported language for kernel development

## Getting Started

The learning curve is real but manageable. Resources like "The Rust Book" (free online) and Rustlings exercises help newcomers. Most developers report becoming productive within a few weeks.

The momentum is undeniable. For systems programming in 2025 and beyond, Rust is increasingly the default choice.
    `.trim(),
    premium: false,
    author: "Marcus Chen",
    publishedAt: "2025-01-20",
    tags: ["rust", "programming", "systems"],
    readTime: "5 min read",
  },
  {
    slug: "open-source-funding-models-that-work",
    title: "Open Source Funding Models That Actually Work",
    excerpt: "How maintainers are finding sustainable paths to fund critical infrastructure projects.",
    content: `
# Open Source Funding Models That Actually Work

Open source software powers the modern internet, yet funding remains a persistent challenge. Here's how projects are finding sustainable paths forward.

## The Sustainability Crisis

Consider: a single maintainer's npm package might have millions of weekly downloads, powering critical infrastructure at Fortune 500 companies. Yet that maintainer often receives nothing in return.

The "xz backdoor" incident in 2024 highlighted the risks: a lone maintainer, overwhelmed and unpaid, accepted help from a malicious contributor who inserted a backdoor into critical Linux infrastructure.

## Models That Work

### 1. Open Core
Offer a free open source version with paid premium features:
- **GitLab**: Open source core, paid enterprise features
- **Elastic**: Elasticsearch free, advanced security paid
- **HashiCorp**: Terraform OSS vs Enterprise

### 2. Support and Services
Monetize expertise rather than code:
- **Red Hat**: Paid support for open source software
- **Canonical**: Ubuntu is free; support contracts aren't

### 3. Sponsorship Platforms
Direct community funding:
- **GitHub Sponsors**: Integrated into the platform
- **Open Collective**: Transparent financial management
- **Tidelift**: Enterprise subscriptions distributed to maintainers

### 4. Foundation Backing
Neutral governance with corporate funding:
- Linux Foundation
- Apache Software Foundation
- Cloud Native Computing Foundation

## What Companies Can Do

1. **Pay for what you use**: Budget for open source like any other vendor
2. **Contribute back**: Engineering time, not just money
3. **Support maintainers directly**: Sponsor individuals, not just foundations

## The Path Forward

The best funding model depends on the project. Small utilities might thrive on sponsorships. Large platforms often need open core or foundation backing.

What matters is that we stop treating open source as "free." The code is free; the maintenance isn't.
    `.trim(),
    premium: false,
    author: "Elena Rodriguez",
    publishedAt: "2025-01-22",
    tags: ["open-source", "sustainability", "funding"],
    readTime: "5 min read",
  },
  {
    slug: "llms-changing-how-we-code",
    title: "How LLMs Are Changing How We Write Code",
    excerpt: "AI coding assistants have matured from novelty to necessity. Here's how developers are adapting.",
    content: `
# How LLMs Are Changing How We Write Code

AI coding assistants have evolved from impressive demos to everyday tools. GitHub Copilot, Claude, ChatGPT, and others are reshaping developer workflows. Here's what's actually working.

## Beyond Autocomplete

Early AI coding tools offered smart autocomplete. Today's LLMs do much more:

- **Generate entire functions** from natural language descriptions
- **Explain unfamiliar code** in plain English
- **Refactor** with architectural awareness
- **Write tests** that cover edge cases
- **Debug** by analyzing error messages and stack traces

## Where LLMs Excel

### Boilerplate Reduction
Writing CRUD endpoints, form validation, or configuration files? LLMs eliminate tedious typing for well-understood patterns.

### Learning New Frameworks
Instead of searching Stack Overflow, developers describe what they want. The AI provides framework-specific code with explanations.

### Code Review Assistance
LLMs catch common issues: potential null dereferences, missing error handling, security anti-patterns.

## Where They Struggle

### Novel Algorithms
When implementing something genuinely new, LLMs often produce plausible-looking but incorrect code.

### Large Codebase Context
Understanding how a change affects a 500,000-line codebase remains challenging for current models.

### Security-Critical Code
AI-generated code should be treated as "code from a junior developer"—review carefully.

## Best Practices

1. **Verify everything**: AI code can be subtly wrong
2. **Provide context**: Better prompts yield better results
3. **Use for iteration**: Generate, test, refine
4. **Learn the patterns**: Understanding helps you spot errors

## The Productivity Question

Studies show 30-50% productivity gains for certain tasks. But total productivity depends on verification overhead. Developers who understand the generated code benefit most.

AI won't replace developers. Developers who use AI effectively will outperform those who don't.
    `.trim(),
    premium: false,
    author: "Jordan Park",
    publishedAt: "2025-01-25",
    tags: ["AI", "programming", "tools"],
    readTime: "5 min read",
  },
  {
    slug: "the-state-of-web-performance-2025",
    title: "The State of Web Performance in 2025",
    excerpt: "Core Web Vitals, edge computing, and the frameworks optimizing for speed.",
    content: `
# The State of Web Performance in 2025

Web performance has evolved from "nice to have" to critical business metric. Google's Core Web Vitals directly impact search rankings. Here's where we stand.

## Core Web Vitals Recap

Google measures three key metrics:

- **LCP (Largest Contentful Paint)**: Main content loads in under 2.5s
- **INP (Interaction to Next Paint)**: Responses to user input in under 200ms
- **CLS (Cumulative Layout Shift)**: Visual stability score under 0.1

Most sites struggle with INP, the newest metric that replaced FID.

## Framework Evolution

Modern frameworks prioritize performance by default:

### React Server Components
Server-side rendering without hydration cost. Components stream to the client as they're ready.

### Astro's Islands Architecture
Static HTML with interactive "islands." JavaScript only loads where needed.

### Qwik's Resumability
Instead of hydration, Qwik resumes exactly where the server left off. Near-instant interactivity.

## Edge Computing Impact

CDNs now execute code, not just cache assets:

- **Cloudflare Workers**: V8 isolates at 300+ locations
- **Vercel Edge Functions**: Middleware without cold starts
- **Deno Deploy**: Full JavaScript at the edge

Database companies responded with edge-compatible products: PlanetScale, Turso, Neon all offer edge connectivity.

## Practical Wins

Quick improvements any site can make:

1. **Lazy load below-fold images**: Native \`loading="lazy"\`
2. **Preload critical assets**: \`<link rel="preload">\`
3. **Font optimization**: \`font-display: swap\` and subset fonts
4. **Compress images**: WebP/AVIF, proper sizing

## Measurement Tools

- **Lighthouse**: Built into Chrome DevTools
- **WebPageTest**: Detailed waterfall analysis
- **CrUX Dashboard**: Real user data from Chrome

## The Bottom Line

Performance is a feature. Users expect instant responses. Search engines reward fast sites. The tools exist—use them.
    `.trim(),
    premium: false,
    author: "Aisha Patel",
    publishedAt: "2025-01-28",
    tags: ["performance", "web", "frontend"],
    readTime: "5 min read",
  },
  {
    slug: "git-workflows-for-modern-teams",
    title: "Git Workflows for Modern Development Teams",
    excerpt: "From trunk-based development to GitFlow—choosing the right branching strategy for your team.",
    content: `
# Git Workflows for Modern Development Teams

Version control isn't just about tracking changes. The right workflow improves velocity, reduces conflicts, and enables continuous delivery.

## Trunk-Based Development

The dominant approach at companies like Google and Meta:

- **Single main branch** (trunk/main)
- **Short-lived feature branches** (< 1 day)
- **Feature flags** instead of long-running branches
- **Continuous integration** runs on every commit

Benefits:
- Reduces merge conflicts
- Enables continuous deployment
- Forces small, incremental changes

Best for: Mature CI/CD, experienced teams, frequent deployments.

## GitHub Flow

Simpler than GitFlow, more structured than trunk-based:

1. Create branch from main
2. Make commits
3. Open pull request
4. Discuss and review
5. Merge to main
6. Deploy

Benefits:
- Easy to understand
- Pull requests enable code review
- Works well with GitHub's tooling

Best for: Open source, teams new to Git, infrequent releases.

## GitFlow

The traditional approach with multiple long-lived branches:

- **main**: Production code
- **develop**: Integration branch
- **feature/**: New features
- **release/**: Release preparation
- **hotfix/**: Emergency fixes

Benefits:
- Clear separation of concerns
- Supports scheduled releases
- Parallel development tracks

Best for: Packaged software, mobile apps, regulated industries.

## Practical Tips

### Commit Messages
Follow conventional commits:
\`\`\`
feat: add user authentication
fix: resolve memory leak in parser
docs: update API documentation
\`\`\`

### Branch Naming
Consistent patterns help automation:
\`\`\`
feature/user-auth
fix/memory-leak
chore/update-deps
\`\`\`

### Merge Strategies
- **Merge commit**: Preserves history, clear branch points
- **Squash merge**: Clean history, loses granularity
- **Rebase**: Linear history, requires care

## The Right Choice

There's no universal best workflow. Consider:
- Team size and experience
- Release frequency
- Regulatory requirements
- CI/CD maturity

Start simple. Add complexity only when needed.
    `.trim(),
    premium: false,
    author: "Carlos Mendez",
    publishedAt: "2025-01-30",
    tags: ["git", "workflow", "teams"],
    readTime: "5 min read",
  },
  {
    slug: "understanding-webassembly-2025",
    title: "Understanding WebAssembly in 2025",
    excerpt: "WASM has moved beyond the browser. Here's how it's reshaping server-side, edge, and plugin systems.",
    content: `
# Understanding WebAssembly in 2025

WebAssembly started as a way to run C++ in browsers. It's become something far more significant: a universal binary format with implications across the entire stack.

## What WebAssembly Is

A compact binary instruction format that runs in a sandboxed virtual machine. Key properties:

- **Fast**: Near-native execution speed
- **Safe**: Memory-isolated, capability-based security
- **Portable**: Same binary runs anywhere
- **Language-agnostic**: Compile from Rust, C++, Go, AssemblyScript, and more

## Browser Use Cases

The original vision is maturing:

- **Figma**: Real-time collaborative design powered by WASM
- **Photoshop Web**: Full application running in browser
- **AutoCAD**: CAD tools without installation
- **Game engines**: Unity, Unreal targeting web via WASM

## Beyond the Browser

The WASI (WebAssembly System Interface) standard enabled server-side use:

### Edge Computing
Cloudflare Workers, Fastly Compute@Edge, and others run WASM modules with microsecond cold starts. No container overhead.

### Plugin Systems
Instead of dynamic libraries or RPC:
- **Envoy Proxy**: WASM filters for custom logic
- **Zed Editor**: Extensions in WASM
- **OPA (Open Policy Agent)**: Policy as WASM modules

### Serverless
- **Fermyon Spin**: WASM-native serverless platform
- **Wasmtime**: Production runtime from Bytecode Alliance
- **WasmEdge**: Kubernetes-native WASM runtime

## Component Model

The emerging Component Model standard enables:
- Language-agnostic interfaces
- Composable modules
- Capability-based linking

Think: mix a Rust image processor with a Python ML model, accessed from JavaScript.

## Getting Started

Languages with mature WASM support:
- **Rust**: First-class support, great tooling
- **AssemblyScript**: TypeScript-like syntax
- **Go**: TinyGo for smaller binaries
- **C/C++**: Via Emscripten

## The Future

Docker's Solomon Hykes said: "If WASM+WASI existed in 2008, we wouldn't have needed to create Docker."

That future is arriving. WASM provides containers' isolation benefits with better performance characteristics. Watch this space.
    `.trim(),
    premium: false,
    author: "Nina Kowalski",
    publishedAt: "2025-02-01",
    tags: ["webassembly", "wasm", "technology"],
    readTime: "6 min read",
  },
  {
    slug: "api-design-principles",
    title: "API Design Principles That Stand the Test of Time",
    excerpt: "Building APIs that developers love to use and that evolve gracefully over time.",
    content: `
# API Design Principles That Stand the Test of Time

Great APIs feel obvious in retrospect. They're easy to use correctly, hard to use incorrectly. Here are principles that create lasting designs.

## Consistency Above All

Users build mental models. Break them and you create confusion.

### Naming Conventions
Pick patterns and stick with them:
\`\`\`
GET /users          # List
GET /users/:id      # Read
POST /users         # Create
PUT /users/:id      # Replace
PATCH /users/:id    # Update
DELETE /users/:id   # Delete
\`\`\`

### Response Formats
Consistent structure across all endpoints:
\`\`\`json
{
  "data": { ... },
  "meta": { "page": 1, "total": 100 },
  "errors": null
}
\`\`\`

## Make Common Tasks Easy

The 80% use case should require minimal code:

\`\`\`javascript
// Good: Simple default
const users = await api.users.list()

// Also good: Power when needed
const users = await api.users.list({
  filter: { role: 'admin' },
  include: ['posts', 'comments'],
  page: { size: 50, cursor: 'abc123' }
})
\`\`\`

## Versioning Strategy

APIs evolve. Plan for it:

### URL Versioning
\`\`\`
/v1/users
/v2/users
\`\`\`
Clear, cacheable, easy to understand.

### Header Versioning
\`\`\`
Accept: application/vnd.api+json; version=2
\`\`\`
Cleaner URLs, more complex clients.

### Additive Changes Only
The best approach: don't break things. Add fields, don't remove or rename them.

## Error Handling

Errors should be:
- **Identifiable**: Unique error codes
- **Actionable**: Tell users how to fix it
- **Consistent**: Same format everywhere

\`\`\`json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "field": "email",
    "documentation_url": "https://docs.api.com/errors#validation"
  }
}
\`\`\`

## Rate Limiting

Protect your service, inform your users:
\`\`\`
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1609459200
\`\`\`

## Documentation

The API is only as good as its docs:
- OpenAPI/Swagger specifications
- Interactive examples (try it now)
- Code samples in multiple languages
- Error code reference

## The Test

A developer should be able to make their first successful API call within 5 minutes of reading the documentation. If they can't, simplify.
    `.trim(),
    premium: false,
    author: "David Kim",
    publishedAt: "2025-02-03",
    tags: ["api", "design", "development"],
    readTime: "5 min read",
  },
  {
    slug: "remote-work-tech-industry-2025",
    title: "Remote Work in Tech: The 2025 Reality",
    excerpt: "Return-to-office mandates versus remote-first culture. Where the industry actually stands.",
    content: `
# Remote Work in Tech: The 2025 Reality

The pandemic proved remote work could work. Now the industry is fragmenting into distinct camps. Here's the current landscape.

## The Return-to-Office Push

Major companies mandating office presence:

- **Amazon**: 5 days in office (up from 3)
- **Apple**: 3 days minimum
- **Google**: Hybrid with office-centric policies
- **Meta**: Largely in-office with exceptions

Reasoning cited:
- Collaboration and innovation
- Company culture
- Real estate investments
- Management preference

## The Remote-First Standouts

Companies doubling down on distributed work:

- **GitLab**: Fully remote, 2,000+ employees across 60+ countries
- **Automattic**: Remote since 2005
- **Zapier**: No offices, never had them
- **Shopify**: "Digital by default"

These companies report:
- Wider talent pools
- Lower overhead costs
- Higher employee satisfaction
- Productivity parity or improvement

## The Hybrid Muddle

Most companies land somewhere in between, often with unclear policies:
- "Flexible" meaning different things to different managers
- Hot-desking reducing office appeal
- Meeting-heavy days undermining focus time
- Commuting costs with fewer office benefits

## What the Data Says

Research findings:
- Remote workers report higher job satisfaction
- Productivity metrics show mixed results
- Collaboration patterns change but adapt
- Junior employees may benefit from in-person mentorship

## Making Remote Work

Companies succeeding remotely share practices:
- **Async-first communication**: Write it down, don't schedule a meeting
- **Documentation culture**: Knowledge must be accessible
- **Intentional socializing**: Virtual coffee, offsites, team gatherings
- **Clear expectations**: Output-focused, not hours-focused
- **Timezone consideration**: Overlap hours, recorded meetings

## Career Implications

For job seekers:
- Remote roles remain competitive (10x+ more applicants)
- Salary adjustments for location vary by company
- Hybrid often means "office-first in practice"
- Contract/freelance naturally remote

## The Long View

Remote work isn't going away. Neither is the office. The industry is sorting into:
1. Remote-first companies (clear philosophy)
2. Office-first companies (clear expectations)
3. Confused hybrid (figure it out later)

The best strategy for workers: know which environment you prefer and choose employers accordingly.
    `.trim(),
    premium: false,
    author: "Rachel Torres",
    publishedAt: "2025-02-05",
    tags: ["remote-work", "careers", "industry"],
    readTime: "5 min read",
  },

  // ============================================
  // PREMIUM ARTICLES (9 total)
  // ============================================
  {
    slug: "advanced-rust-memory-patterns",
    title: "Advanced Rust Memory Patterns for Systems Programming",
    excerpt: "Interior mutability, pinning, and arena allocation—techniques for writing high-performance Rust.",
    content: `
# Advanced Rust Memory Patterns for Systems Programming

Rust's ownership system provides safety by default. But systems programming sometimes requires escape hatches. Here's how experts use advanced patterns without sacrificing safety.

## Interior Mutability

When you need mutation through shared references:

### RefCell: Runtime Borrow Checking
\`\`\`rust
use std::cell::RefCell;

struct Graph {
    nodes: RefCell<Vec<Node>>,
}

impl Graph {
    fn add_node(&self, node: Node) {
        // Borrow check happens at runtime
        self.nodes.borrow_mut().push(node);
    }
}
\`\`\`

Runtime overhead is minimal. Panics on double-mutable-borrow.

### Cell: Copy Types Only
\`\`\`rust
use std::cell::Cell;

struct Counter {
    value: Cell<u32>,
}

impl Counter {
    fn increment(&self) {
        self.value.set(self.value.get() + 1);
    }
}
\`\`\`

Zero overhead for Copy types. No borrowing—just get/set.

### UnsafeCell: The Foundation
All interior mutability builds on \`UnsafeCell\`. Use directly only when implementing custom primitives.

## Pinning for Self-Referential Structures

Async Rust requires pinning for futures that reference themselves:

\`\`\`rust
use std::pin::Pin;
use std::marker::PhantomPinned;

struct SelfReferential {
    data: String,
    // Points into data
    pointer: *const String,
    _pin: PhantomPinned,
}

impl SelfReferential {
    fn new(data: String) -> Pin<Box<Self>> {
        let mut boxed = Box::new(Self {
            data,
            pointer: std::ptr::null(),
            _pin: PhantomPinned,
        });

        let ptr: *const String = &boxed.data;
        unsafe {
            boxed.as_mut().pointer = ptr;
        }

        Box::into_pin(boxed)
    }
}
\`\`\`

\`Pin\` guarantees the memory location won't change, making self-references safe.

## Arena Allocation

For performance-critical scenarios with many short-lived allocations:

\`\`\`rust
use bumpalo::Bump;

fn parse_json(arena: &Bump, input: &str) -> &Value {
    // All allocations from this arena
    // Free everything at once when arena drops
    let parser = Parser::new_in(arena);
    parser.parse(input)
}
\`\`\`

Benefits:
- Allocation is a pointer bump (extremely fast)
- Deallocation is instant (drop the arena)
- Cache-friendly memory layout

Popular crates: \`bumpalo\`, \`typed-arena\`

## Custom Allocators

Rust 1.74+ supports custom allocators:

\`\`\`rust
use std::alloc::{Allocator, Global, Layout};

struct TrackingAllocator {
    bytes_allocated: AtomicUsize,
}

unsafe impl Allocator for TrackingAllocator {
    fn allocate(&self, layout: Layout) -> Result<NonNull<[u8]>, AllocError> {
        self.bytes_allocated.fetch_add(layout.size(), Ordering::SeqCst);
        Global.allocate(layout)
    }

    unsafe fn deallocate(&self, ptr: NonNull<u8>, layout: Layout) {
        self.bytes_allocated.fetch_sub(layout.size(), Ordering::SeqCst);
        Global.deallocate(ptr, layout)
    }
}
\`\`\`

## When to Use What

| Pattern | Use Case |
|---------|----------|
| RefCell | Graph structures, caches |
| Cell | Counters, flags |
| Pin | Async code, intrusive collections |
| Arena | Parsers, compilers, game frames |
| Custom allocator | Memory tracking, pooling |

## Safety Invariants

These patterns are safe because they maintain invariants:
- Interior mutability: No simultaneous mutable borrows
- Pinning: Address stability after pin
- Arenas: Lifetime tied to arena

Understand the invariant. Maintain it. Enjoy safe performance.

---

*Premium content for The New Post subscribers.*
    `.trim(),
    premium: true,
    author: "Dr. Katherine Zhao",
    publishedAt: "2025-01-16",
    tags: ["rust", "systems", "memory"],
    readTime: "10 min read",
  },
  {
    slug: "building-resilient-distributed-systems",
    title: "Building Resilient Distributed Systems: Lessons from Production",
    excerpt: "Circuit breakers, bulkheads, and chaos engineering—patterns that keep systems running when things go wrong.",
    content: `
# Building Resilient Distributed Systems: Lessons from Production

Distributed systems fail. Networks partition. Servers crash. Dependencies timeout. The goal isn't preventing failure—it's surviving it gracefully.

## The Fallacies of Distributed Computing

Every developer should internalize these:

1. The network is reliable (it isn't)
2. Latency is zero (it isn't)
3. Bandwidth is infinite (it isn't)
4. The network is secure (it isn't)
5. Topology doesn't change (it does)
6. There is one administrator (there isn't)
7. Transport cost is zero (it isn't)
8. The network is homogeneous (it isn't)

Design for failure. Test for failure. Expect failure.

## Circuit Breakers

Prevent cascading failures by failing fast:

\`\`\`typescript
class CircuitBreaker {
  private failures = 0;
  private lastFailure: Date | null = null;
  private state: 'closed' | 'open' | 'half-open' = 'closed';

  async execute<T>(operation: () => Promise<T>): Promise<T> {
    if (this.state === 'open') {
      if (Date.now() - this.lastFailure!.getTime() > 30000) {
        this.state = 'half-open';
      } else {
        throw new Error('Circuit is open');
      }
    }

    try {
      const result = await operation();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  private onSuccess() {
    this.failures = 0;
    this.state = 'closed';
  }

  private onFailure() {
    this.failures++;
    this.lastFailure = new Date();
    if (this.failures >= 5) {
      this.state = 'open';
    }
  }
}
\`\`\`

States:
- **Closed**: Normal operation
- **Open**: Fail immediately (dependency is down)
- **Half-open**: Allow one request to test recovery

## Bulkheads

Isolate failures to prevent total system collapse:

\`\`\`python
from concurrent.futures import ThreadPoolExecutor

class BulkheadedService:
    def __init__(self):
        # Separate thread pools per dependency
        self.payment_pool = ThreadPoolExecutor(max_workers=10)
        self.inventory_pool = ThreadPoolExecutor(max_workers=10)
        self.shipping_pool = ThreadPoolExecutor(max_workers=5)

    def process_order(self, order):
        # If shipping is slow, it only exhausts shipping pool
        # Payment and inventory continue working
        payment = self.payment_pool.submit(self.charge, order)
        inventory = self.inventory_pool.submit(self.reserve, order)
        shipping = self.shipping_pool.submit(self.schedule, order)

        return payment.result(), inventory.result(), shipping.result()
\`\`\`

Apply bulkheads at:
- Thread/connection pool level
- Container/pod level
- Service level
- Region/zone level

## Retry with Exponential Backoff

Not all failures are permanent:

\`\`\`go
func retryWithBackoff(operation func() error, maxRetries int) error {
    var err error
    for i := 0; i < maxRetries; i++ {
        err = operation()
        if err == nil {
            return nil
        }

        // Exponential backoff with jitter
        baseDelay := math.Pow(2, float64(i)) * 100 // ms
        jitter := rand.Float64() * 100
        time.Sleep(time.Duration(baseDelay + jitter) * time.Millisecond)
    }
    return err
}
\`\`\`

Critical: Add jitter. Without it, retries synchronize and create thundering herds.

## Timeouts Everywhere

Every external call needs a timeout:

\`\`\`java
HttpClient client = HttpClient.newBuilder()
    .connectTimeout(Duration.ofSeconds(5))
    .build();

HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://api.service.com/data"))
    .timeout(Duration.ofSeconds(10))
    .build();
\`\`\`

No timeout = unbounded wait = resource exhaustion = cascading failure.

## Chaos Engineering

Intentionally break things in production:

- **Netflix Chaos Monkey**: Randomly terminates instances
- **Gremlin**: Controlled failure injection
- **AWS Fault Injection Simulator**: Managed chaos experiments

Start small:
1. Define steady state (what "working" looks like)
2. Hypothesize about failure impact
3. Inject failure in production
4. Measure actual vs. expected behavior
5. Fix discrepancies

## Observability Is Non-Negotiable

You can't fix what you can't see:

- **Metrics**: Request rate, error rate, latency percentiles
- **Logs**: Structured, correlated by trace ID
- **Traces**: End-to-end request flow

The three pillars work together. Alerts trigger investigation. Metrics show impact. Traces find root cause. Logs provide detail.

## Production Lessons

1. **Graceful degradation > hard failure**: Serve stale data, disable features, show cached content
2. **Test the recovery path**: Failover you haven't tested doesn't work
3. **Practice incidents**: Game days, chaos experiments, tabletop exercises
4. **Document runbooks**: When 3 AM comes, you won't remember
5. **Automate recovery**: Human response time is too slow

Build systems that bend, not break.

---

*This premium article is for The New Post subscribers.*
    `.trim(),
    premium: true,
    author: "Michael Torres",
    publishedAt: "2025-01-18",
    tags: ["distributed-systems", "architecture", "reliability"],
    readTime: "12 min read",
  },
  {
    slug: "security-vulnerabilities-in-production",
    title: "Security Vulnerabilities We've Seen in Production",
    excerpt: "Real-world security issues from code review and incident response. Learn from others' mistakes.",
    content: `
# Security Vulnerabilities We've Seen in Production

After years of security reviews and incident response, patterns emerge. These are real vulnerabilities (anonymized) that made it to production. Learn from them.

## SQL Injection Still Exists

Yes, in 2025. Found in a financial services application:

\`\`\`javascript
// VULNERABLE - string concatenation
const query = \`SELECT * FROM accounts WHERE user_id = '\${userId}'\`;
db.query(query);
\`\`\`

The fix is always parameterization:

\`\`\`javascript
// SAFE - parameterized query
const query = 'SELECT * FROM accounts WHERE user_id = $1';
db.query(query, [userId]);
\`\`\`

This was in code written in 2024, by experienced developers, for a regulated industry. Complacency is dangerous.

## JWT Misconfiguration

Multiple applications trusting JWTs without proper validation:

\`\`\`javascript
// VULNERABLE - algorithm confusion attack
const decoded = jwt.verify(token, publicKey);
// Attacker sends token with alg: 'HS256'
// signed with the PUBLIC key as HMAC secret
\`\`\`

The fix:

\`\`\`javascript
// SAFE - explicit algorithm
const decoded = jwt.verify(token, publicKey, {
  algorithms: ['RS256'] // Only accept expected algorithm
});
\`\`\`

Also seen:
- Accepting \`none\` algorithm
- Not validating \`exp\` claim
- Trusting \`kid\` header without validation

## Server-Side Request Forgery (SSRF)

A webhook processing service:

\`\`\`python
# VULNERABLE - unvalidated URL
def process_webhook(url):
    response = requests.get(url)  # User controls URL
    return response.text
\`\`\`

Attackers used this to:
- Access internal metadata services (169.254.169.254)
- Port scan internal network
- Access localhost services

Defense requires multiple layers:

\`\`\`python
# SAFER - validate and restrict
def process_webhook(url):
    parsed = urlparse(url)

    # Block internal IPs
    try:
        ip = socket.gethostbyname(parsed.hostname)
        if ipaddress.ip_address(ip).is_private:
            raise ValueError("Internal IPs not allowed")
    except socket.gaierror:
        raise ValueError("Invalid hostname")

    # Allowlist protocols
    if parsed.scheme not in ['http', 'https']:
        raise ValueError("Invalid protocol")

    # Use egress proxy with network restrictions
    response = requests.get(url, proxies={'http': EGRESS_PROXY})
    return response.text
\`\`\`

## Insecure Direct Object References

API returning data for any ID:

\`\`\`javascript
// VULNERABLE - no authorization check
app.get('/api/documents/:id', async (req, res) => {
  const doc = await Document.findById(req.params.id);
  res.json(doc); // Any authenticated user can access any document
});
\`\`\`

Fix requires authorization at the query level:

\`\`\`javascript
// SAFE - scoped to user
app.get('/api/documents/:id', async (req, res) => {
  const doc = await Document.findOne({
    _id: req.params.id,
    ownerId: req.user.id // Only return if user owns it
  });
  if (!doc) return res.status(404).send('Not found');
  res.json(doc);
});
\`\`\`

## Deserialization Vulnerabilities

A Java application accepting serialized objects:

\`\`\`java
// VULNERABLE - deserializing untrusted data
ObjectInputStream ois = new ObjectInputStream(inputStream);
Object obj = ois.readObject(); // Remote code execution possible
\`\`\`

Attackers craft malicious serialized objects that execute code during deserialization. Entire class hierarchies (ysoserial gadget chains) exist for exploitation.

Defenses:
- Never deserialize untrusted data
- Use safe formats (JSON, Protocol Buffers)
- If unavoidable, use serialization filters (JEP 290)

## Secrets in Source Control

Found in git history:

\`\`\`
# .env (committed accidentally)
DATABASE_URL=postgres://admin:supersecret@prod-db:5432/app
AWS_SECRET_KEY=AKIA...
STRIPE_SECRET=sk_live_...
\`\`\`

The secrets were rotated, but only after an incident. Proactive scanning should catch this:

- Pre-commit hooks (detect-secrets, gitleaks)
- CI scanning for secrets
- Git history analysis

## Defense in Depth Checklist

- [ ] Input validation at all boundaries
- [ ] Output encoding for context (HTML, SQL, shell)
- [ ] Authentication on all endpoints (not just frontend)
- [ ] Authorization checks in database queries
- [ ] Secrets management (never in code)
- [ ] Dependency scanning (known vulnerabilities)
- [ ] Security headers (CSP, HSTS, etc.)
- [ ] Rate limiting on sensitive endpoints
- [ ] Audit logging for security-relevant events
- [ ] Regular penetration testing

Security is a process, not a feature. These issues existed because checks were skipped "just this once." Every shortcut is technical debt with compounding interest.

---

*Premium security content for The New Post subscribers.*
    `.trim(),
    premium: true,
    author: "Alex Chen, Security Engineer",
    publishedAt: "2025-01-21",
    tags: ["security", "vulnerabilities", "production"],
    readTime: "11 min read",
  },
  {
    slug: "performance-engineering-deep-dive",
    title: "Performance Engineering: A Deep Dive into Optimization",
    excerpt: "Profiling, benchmarking, and optimization techniques used by performance engineers at scale.",
    content: `
# Performance Engineering: A Deep Dive into Optimization

Performance isn't an afterthought. It's a discipline. Here's how performance engineers approach optimization systematically.

## The Scientific Method of Performance

1. **Measure** current performance
2. **Hypothesize** about bottlenecks
3. **Experiment** with targeted changes
4. **Validate** improvements with data

Never optimize without measuring. Intuition about performance is often wrong.

## Profiling: Find the Bottleneck

### CPU Profiling

Sampling profilers capture stack traces at intervals:

\`\`\`bash
# Linux perf
perf record -g ./my-program
perf report

# Node.js
node --prof app.js
node --prof-process isolate-*.log > profile.txt

# Python
python -m cProfile -o output.prof script.py
\`\`\`

Flame graphs visualize where time is spent. Wide bars = hot code paths.

### Memory Profiling

Track allocations to find leaks and churn:

\`\`\`bash
# Valgrind (C/C++)
valgrind --tool=massif ./my-program

# Go
go test -memprofile mem.prof
go tool pprof mem.prof

# Chrome DevTools
# Memory tab → Allocation timeline
\`\`\`

High allocation rates cause GC pressure. Even without leaks, excessive allocation hurts.

### I/O Profiling

Often the real bottleneck:

\`\`\`bash
# strace (Linux)
strace -c ./my-program  # Summary of syscalls
strace -e trace=read,write ./my-program  # Specific calls

# Database queries
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'test@example.com';
\`\`\`

## Benchmarking

### Microbenchmarks

Test specific functions in isolation:

\`\`\`rust
// Criterion (Rust)
fn bench_parser(c: &mut Criterion) {
    c.bench_function("parse_json", |b| {
        b.iter(|| parse_json(black_box(INPUT)))
    });
}
\`\`\`

\`\`\`go
// Go testing
func BenchmarkParse(b *testing.B) {
    for i := 0; i < b.N; i++ {
        Parse(input)
    }
}
\`\`\`

### Load Testing

Test system behavior under realistic load:

\`\`\`bash
# k6
k6 run --vus 100 --duration 5m script.js

# wrk
wrk -t12 -c400 -d30s http://localhost:8080/api/users
\`\`\`

Key metrics:
- Throughput (requests/second)
- Latency (p50, p95, p99)
- Error rate

## Common Optimization Patterns

### Caching

The fastest request is one you don't make:

\`\`\`python
from functools import lru_cache

@lru_cache(maxsize=1000)
def get_user(user_id: str) -> User:
    return db.query("SELECT * FROM users WHERE id = ?", user_id)
\`\`\`

Cache invalidation is hard. Consider:
- Time-based expiration (TTL)
- Event-based invalidation
- Cache-aside pattern

### Batching

Reduce round-trip overhead:

\`\`\`sql
-- Instead of N queries
SELECT * FROM products WHERE id = 1;
SELECT * FROM products WHERE id = 2;
...

-- Single query
SELECT * FROM products WHERE id IN (1, 2, 3, ...);
\`\`\`

### Connection Pooling

Reuse expensive resources:

\`\`\`javascript
const pool = new Pool({
  max: 20,                 // Maximum connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Connections are reused, not created per-request
const client = await pool.connect();
try {
  await client.query('SELECT ...');
} finally {
  client.release();
}
\`\`\`

### Data Structure Selection

Algorithm choice matters:

| Operation | Array | Hash Map | Sorted Array |
|-----------|-------|----------|--------------|
| Access by index | O(1) | N/A | O(1) |
| Search | O(n) | O(1) | O(log n) |
| Insert | O(n) | O(1) | O(n) |

## Database Optimization

### Indexing Strategy

\`\`\`sql
-- Query pattern
SELECT * FROM orders
WHERE customer_id = ?
  AND status = 'pending'
ORDER BY created_at DESC;

-- Supporting index
CREATE INDEX idx_orders_customer_status_created
ON orders (customer_id, status, created_at DESC);
\`\`\`

Index columns appear in WHERE, then ORDER BY.

### Query Analysis

\`\`\`sql
EXPLAIN ANALYZE
SELECT u.*, COUNT(o.id) as order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id;
\`\`\`

Look for:
- Sequential scans on large tables (need index?)
- Nested loops with high row counts
- Sort operations (can index provide order?)

## The Performance Budget

Define acceptable thresholds:

| Metric | Target | Acceptable | Unacceptable |
|--------|--------|------------|--------------|
| p50 latency | < 50ms | < 100ms | > 200ms |
| p99 latency | < 200ms | < 500ms | > 1s |
| Error rate | < 0.1% | < 1% | > 5% |

Monitor in production. Alert on degradation.

## Production Wisdom

1. **Optimize the hot path**: 90% of time in 10% of code
2. **Measure in production**: Synthetic benchmarks miss reality
3. **Consider tail latency**: p99 affects user experience
4. **Watch for regressions**: Performance tests in CI
5. **Document trade-offs**: Optimization decisions need context

Performance is a feature. Treat it like one.

---

*Premium content for The New Post subscribers.*
    `.trim(),
    premium: true,
    author: "James Park",
    publishedAt: "2025-01-24",
    tags: ["performance", "optimization", "engineering"],
    readTime: "13 min read",
  },
  {
    slug: "kubernetes-internals-explained",
    title: "Kubernetes Internals Explained: How K8s Actually Works",
    excerpt: "Understanding the control plane, scheduler, and container runtime at a deep level.",
    content: `
# Kubernetes Internals Explained: How K8s Actually Works

Kubernetes abstracts infrastructure complexity. But understanding the internals helps you debug issues, optimize performance, and make better architectural decisions.

## Architecture Overview

\`\`\`
┌──────────────────────────────────────────────────────┐
│                     Control Plane                     │
│  ┌──────────┐  ┌──────────┐  ┌────────────────────┐  │
│  │ API      │  │ etcd     │  │ Controller Manager │  │
│  │ Server   │◄─┤ (state)  │◄─┤ (reconciliation)   │  │
│  └────┬─────┘  └──────────┘  └────────────────────┘  │
│       │                                               │
│       │        ┌──────────────────┐                  │
│       └────────┤ Scheduler        │                  │
│                │ (pod placement)  │                  │
│                └──────────────────┘                  │
└──────────────────────────────────────────────────────┘
                         │
         ┌───────────────┼───────────────┐
         ▼               ▼               ▼
    ┌─────────┐    ┌─────────┐    ┌─────────┐
    │ Node 1  │    │ Node 2  │    │ Node 3  │
    │ kubelet │    │ kubelet │    │ kubelet │
    │ runtime │    │ runtime │    │ runtime │
    └─────────┘    └─────────┘    └─────────┘
\`\`\`

## etcd: The Source of Truth

All cluster state lives in etcd, a distributed key-value store.

\`\`\`bash
# Keys are paths like:
/registry/pods/default/my-pod
/registry/deployments/default/my-deployment
/registry/services/default/my-service
\`\`\`

Properties:
- Raft consensus for consistency
- Watch API for change notifications
- Compaction for storage management

Performance insight: etcd writes are the bottleneck for large clusters. Separate etcd to dedicated SSDs.

## API Server: The Gateway

Every component communicates through the API server:

\`\`\`
kubectl apply ──► API Server ──► etcd
                      │
                      ├──► Authentication
                      ├──► Authorization (RBAC)
                      ├──► Admission Controllers
                      └──► Validation
\`\`\`

### Admission Controllers

Intercept requests before persistence:

\`\`\`yaml
# Example: LimitRanger sets defaults
apiVersion: v1
kind: LimitRange
metadata:
  name: default-limits
spec:
  limits:
  - default:
      cpu: "500m"
      memory: "256Mi"
    type: Container
\`\`\`

### Watch Mechanism

Controllers don't poll—they watch:

\`\`\`go
// Controller watching for Pod changes
watcher, _ := clientset.CoreV1().Pods("").Watch(context.TODO(),
    metav1.ListOptions{})

for event := range watcher.ResultChan() {
    pod := event.Object.(*v1.Pod)
    switch event.Type {
    case watch.Added:
        // Handle new pod
    case watch.Modified:
        // Handle update
    case watch.Deleted:
        // Handle deletion
    }
}
\`\`\`

## Controller Manager: Reconciliation Loops

Controllers implement the reconciliation pattern:

\`\`\`
Desired State ──► Controller ──► Current State
(etcd)          (reconcile)     (cluster)
\`\`\`

### Deployment Controller

\`\`\`go
func (c *DeploymentController) syncDeployment(key string) error {
    deployment := c.getDeployment(key)

    // Compute desired ReplicaSet
    newRS := c.computeNewReplicaSet(deployment)

    // Scale up new, scale down old
    if currentReplicas < desiredReplicas {
        c.scaleUp(newRS)
    } else {
        c.scaleDown(oldRS)
    }

    // Update status
    c.updateDeploymentStatus(deployment)
    return nil
}
\`\`\`

Key insight: Controllers are level-triggered, not edge-triggered. They reconcile to desired state regardless of how things got out of sync.

## Scheduler: Pod Placement

When a pod is created without a node assignment:

\`\`\`
1. Filter: Which nodes CAN run this pod?
   - Sufficient resources?
   - Matching nodeSelector/affinity?
   - Tolerating taints?

2. Score: Which node is BEST?
   - Resource balance
   - Pod affinity/anti-affinity
   - Custom priorities

3. Bind: Assign pod to winning node
\`\`\`

\`\`\`yaml
# Influence scheduling
apiVersion: v1
kind: Pod
spec:
  nodeSelector:
    disk: ssd
  affinity:
    podAntiAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
      - labelSelector:
          matchLabels:
            app: web
        topologyKey: "kubernetes.io/hostname"
\`\`\`

## kubelet: The Node Agent

Each node runs kubelet, responsible for:

1. **Pod lifecycle**: Start, stop, health check
2. **Volume mounting**: PV/PVC attachment
3. **Container runtime**: Interface via CRI

\`\`\`
kubelet ──► CRI ──► containerd ──► runc ──► container
                         │
                         └──► OCI Image
\`\`\`

### Pod Startup Sequence

\`\`\`
1. kubelet sees pod assigned to node (watch)
2. Pull images (if needed)
3. Create sandbox (pause container)
4. Set up networking (CNI)
5. Mount volumes
6. Start init containers (sequential)
7. Start main containers (parallel)
8. Run probes (startup, liveness, readiness)
\`\`\`

## Networking: The CNI Layer

Kubernetes networking requirements:
- All pods can communicate without NAT
- Nodes can communicate with pods without NAT
- Pod's IP is same across cluster

CNI plugins implement this differently:

| Plugin | Approach |
|--------|----------|
| Calico | BGP routing |
| Cilium | eBPF dataplane |
| Flannel | VXLAN overlay |
| AWS VPC CNI | Native VPC networking |

### Service Networking

\`\`\`yaml
apiVersion: v1
kind: Service
metadata:
  name: my-service
spec:
  selector:
    app: my-app
  ports:
  - port: 80
    targetPort: 8080
\`\`\`

kube-proxy (or eBPF in Cilium) implements:
- ClusterIP: Virtual IP → pod endpoints
- NodePort: Node port → service
- LoadBalancer: Cloud LB → NodePort

## Debugging with Internals Knowledge

### Pod stuck in Pending

\`\`\`bash
# Check scheduler
kubectl describe pod my-pod
# Look for: "0/3 nodes available: 3 Insufficient cpu"

# Check events
kubectl get events --field-selector involvedObject.name=my-pod
\`\`\`

### Pod stuck in ContainerCreating

\`\`\`bash
# Often network/volume issues
kubectl describe pod my-pod
# Look for: "network plugin not ready" or "volume mount failed"

# Check kubelet logs on node
journalctl -u kubelet -f
\`\`\`

### High API server latency

\`\`\`bash
# Check etcd performance
etcdctl endpoint status --write-out=table

# Check request latency metrics
kubectl get --raw /metrics | grep apiserver_request_duration
\`\`\`

Understanding internals transforms debugging from guesswork to systematic analysis.

---

*Premium Kubernetes content for The New Post subscribers.*
    `.trim(),
    premium: true,
    author: "Sarah Kim",
    publishedAt: "2025-01-27",
    tags: ["kubernetes", "infrastructure", "containers"],
    readTime: "14 min read",
  },
  {
    slug: "database-design-high-traffic",
    title: "Database Design for High-Traffic Applications",
    excerpt: "Sharding strategies, replication topologies, and query optimization for databases at scale.",
    content: `
# Database Design for High-Traffic Applications

When your database handles millions of requests, design decisions have outsized impact. Here's how to architect for scale.

## Choosing the Right Database

### Relational (PostgreSQL, MySQL)
Best for:
- Complex queries and joins
- ACID transactions
- Structured data with relationships

### Document (MongoDB, DynamoDB)
Best for:
- Flexible schemas
- Document-centric access patterns
- Horizontal scaling requirements

### Key-Value (Redis, Memcached)
Best for:
- Caching
- Session storage
- Simple, fast lookups

### Time-Series (TimescaleDB, InfluxDB)
Best for:
- Metrics and monitoring
- IoT data
- Event logging

Choose based on access patterns, not hype.

## Schema Design for Scale

### Denormalization Trade-offs

Normalized (3NF):
\`\`\`sql
-- Multiple tables, joins required
SELECT u.name, o.total, p.name
FROM users u
JOIN orders o ON u.id = o.user_id
JOIN order_items oi ON o.id = oi.order_id
JOIN products p ON oi.product_id = p.id
WHERE u.id = 123;
\`\`\`

Denormalized:
\`\`\`sql
-- Single table, data duplicated
SELECT user_name, order_total, product_names
FROM order_summary
WHERE user_id = 123;
\`\`\`

Trade-offs:
| Aspect | Normalized | Denormalized |
|--------|------------|--------------|
| Storage | Efficient | Wasteful |
| Writes | Simple | Complex (update many rows) |
| Reads | Slower (joins) | Faster (single table) |
| Consistency | Guaranteed | Must maintain manually |

### Index Strategy

\`\`\`sql
-- Query pattern
SELECT * FROM orders
WHERE user_id = ? AND status = 'active'
ORDER BY created_at DESC
LIMIT 20;

-- Compound index (order matters!)
CREATE INDEX idx_orders_user_status_created
ON orders (user_id, status, created_at DESC);
\`\`\`

Index rules:
1. Index columns in WHERE clauses
2. Leading columns should be equality conditions
3. Range conditions last
4. Include ORDER BY columns

### Avoiding Hot Partitions

Bad: Sequential IDs as partition key
\`\`\`
INSERT INTO events (id, ...) VALUES (1, ...)  -- Shard 1
INSERT INTO events (id, ...) VALUES (2, ...)  -- Shard 1
-- All writes go to same shard!
\`\`\`

Better: Distribute writes
\`\`\`
-- Use UUID or compound key
INSERT INTO events (id, ...) VALUES (uuid_generate_v4(), ...)

-- Or prefix with shard key
INSERT INTO events (id, ...) VALUES (user_id || '_' || seq, ...)
\`\`\`

## Replication Strategies

### Primary-Replica (Read Replicas)

\`\`\`
      Writes
         │
         ▼
    ┌─────────┐
    │ Primary │
    └────┬────┘
         │ Replication
    ┌────┴────┬────────┐
    ▼         ▼        ▼
┌───────┐ ┌───────┐ ┌───────┐
│Replica│ │Replica│ │Replica│
└───────┘ └───────┘ └───────┘
    ▲         ▲        ▲
    └─────────┴────────┘
           Reads
\`\`\`

Considerations:
- Replication lag (eventual consistency)
- Read-your-writes guarantees
- Failover automation

### Multi-Primary (Active-Active)

Use cases:
- Geographic distribution
- High availability

Challenges:
- Conflict resolution
- Increased complexity

## Sharding Patterns

### Hash-Based Sharding

\`\`\`python
def get_shard(user_id: str, num_shards: int) -> int:
    return hash(user_id) % num_shards
\`\`\`

Pros: Even distribution
Cons: Resharding requires data migration

### Range-Based Sharding

\`\`\`
Shard 1: user_id A-M
Shard 2: user_id N-Z
\`\`\`

Pros: Range queries work
Cons: Uneven distribution, hotspots

### Directory-Based Sharding

\`\`\`python
def get_shard(user_id: str) -> str:
    return shard_directory.lookup(user_id)
\`\`\`

Pros: Flexible placement
Cons: Directory is single point of failure

## Connection Management

### Pooling

\`\`\`python
# Without pooling
def get_user(user_id):
    conn = db.connect()  # Expensive!
    result = conn.query(...)
    conn.close()
    return result

# With pooling
pool = ConnectionPool(min=5, max=50)

def get_user(user_id):
    conn = pool.get()  # Reuse existing
    try:
        return conn.query(...)
    finally:
        pool.release(conn)
\`\`\`

Pool sizing: (connections_per_pod * num_pods) < max_db_connections

### Connection Proxy

\`\`\`
App Pods ──► PgBouncer ──► PostgreSQL
             (pooler)
\`\`\`

Benefits:
- Connection multiplexing
- Graceful failover
- Query caching (some proxies)

## Query Optimization

### EXPLAIN ANALYZE

\`\`\`sql
EXPLAIN ANALYZE
SELECT u.*, COUNT(o.id)
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.created_at > '2024-01-01'
GROUP BY u.id;

-- Look for:
-- Seq Scan (need index?)
-- Nested Loop (expensive with large tables)
-- Sort (can index provide order?)
\`\`\`

### Common Optimizations

\`\`\`sql
-- Use covering index
CREATE INDEX idx_orders_covering
ON orders (user_id) INCLUDE (total, status);

-- Partial index for common filter
CREATE INDEX idx_orders_active
ON orders (user_id, created_at)
WHERE status = 'active';

-- Avoid SELECT *
SELECT id, name, email  -- Only needed columns
FROM users WHERE id = ?;
\`\`\`

## Caching Layer

\`\`\`
App ──► Cache (Redis) ──miss──► Database
              │
              └──hit──► Return immediately
\`\`\`

Cache patterns:
- **Cache-aside**: App manages cache
- **Read-through**: Cache fetches on miss
- **Write-through**: Write cache, cache writes DB
- **Write-behind**: Write cache, async DB write

Cache invalidation strategies:
- TTL expiration
- Event-based invalidation
- Version tagging

## Monitoring Essentials

| Metric | Warning | Critical |
|--------|---------|----------|
| Connection usage | > 70% | > 90% |
| Query latency p99 | > 100ms | > 500ms |
| Replication lag | > 1s | > 10s |
| Disk usage | > 70% | > 85% |
| Lock wait time | > 100ms | > 1s |

Build dashboards. Set alerts. Respond quickly.

---

*Premium database content for The New Post subscribers.*
    `.trim(),
    premium: true,
    author: "Robert Chen",
    publishedAt: "2025-01-29",
    tags: ["database", "architecture", "scaling"],
    readTime: "15 min read",
  },
  {
    slug: "typescript-advanced-patterns",
    title: "Advanced TypeScript Patterns for Large Codebases",
    excerpt: "Template literal types, conditional types, and patterns that make TypeScript sing at scale.",
    content: `
# Advanced TypeScript Patterns for Large Codebases

TypeScript's type system is remarkably powerful. These patterns leverage advanced features to create safer, more maintainable code.

## Template Literal Types

Build types from string patterns:

\`\`\`typescript
type Route = \`/api/\${string}\`;
type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';
type APIEndpoint = \`\${HTTPMethod} \${Route}\`;

// Valid
const endpoint: APIEndpoint = 'GET /api/users';

// Error: Type '"PATCH /api/users"' is not assignable
const invalid: APIEndpoint = 'PATCH /api/users';
\`\`\`

### Event Names

\`\`\`typescript
type EventType = 'click' | 'focus' | 'blur';
type EventHandler = \`on\${Capitalize<EventType>}\`;
// Result: 'onClick' | 'onFocus' | 'onBlur'
\`\`\`

### CSS Properties

\`\`\`typescript
type CSSProperty =
  | \`margin-\${'top' | 'right' | 'bottom' | 'left'}\`
  | \`padding-\${'top' | 'right' | 'bottom' | 'left'}\`;

function setStyle(prop: CSSProperty, value: string) {
  // ...
}

setStyle('margin-top', '10px');    // OK
setStyle('margin-center', '10px'); // Error
\`\`\`

## Conditional Types

Types that depend on other types:

\`\`\`typescript
type IsArray<T> = T extends any[] ? true : false;

type A = IsArray<string[]>;  // true
type B = IsArray<string>;    // false
\`\`\`

### Extract and Exclude

\`\`\`typescript
type EventPayload =
  | { type: 'click'; x: number; y: number }
  | { type: 'keypress'; key: string }
  | { type: 'scroll'; offset: number };

// Extract events with 'x' property
type HasPosition = Extract<EventPayload, { x: number }>;
// Result: { type: 'click'; x: number; y: number }

// Exclude click events
type NonClick = Exclude<EventPayload, { type: 'click' }>;
// Result: { type: 'keypress'; ... } | { type: 'scroll'; ... }
\`\`\`

### Infer Keyword

Extract types from complex structures:

\`\`\`typescript
type GetReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function fetchUser(): Promise<User> { ... }

type FetchUserReturn = GetReturnType<typeof fetchUser>;
// Result: Promise<User>

// Go deeper
type Awaited<T> = T extends Promise<infer U> ? U : T;
type User = Awaited<FetchUserReturn>;
// Result: User
\`\`\`

## Mapped Types

Transform type properties systematically:

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
}

// Make all properties optional
type PartialUser = Partial<User>;

// Make all properties required
type RequiredUser = Required<User>;

// Make all properties readonly
type ReadonlyUser = Readonly<User>;

// Pick specific properties
type UserPreview = Pick<User, 'id' | 'name'>;
\`\`\`

### Custom Mapped Types

\`\`\`typescript
// Nullable version of all properties
type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

// Getter methods for all properties
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type UserGetters = Getters<User>;
// Result: { getId: () => string; getName: () => string; ... }
\`\`\`

## Branded Types

Prevent mixing similar primitives:

\`\`\`typescript
type UserId = string & { readonly __brand: 'UserId' };
type OrderId = string & { readonly __brand: 'OrderId' };

function getUser(id: UserId): User { ... }
function getOrder(id: OrderId): Order { ... }

const userId = 'user_123' as UserId;
const orderId = 'order_456' as OrderId;

getUser(userId);   // OK
getUser(orderId);  // Error: OrderId not assignable to UserId
\`\`\`

### Type-Safe IDs

\`\`\`typescript
declare const brand: unique symbol;

type Brand<T, B> = T & { [brand]: B };

type UserId = Brand<string, 'UserId'>;
type Email = Brand<string, 'Email'>;
type URL = Brand<string, 'URL'>;

function sendEmail(to: Email, link: URL): void { ... }

const email = 'user@example.com' as Email;
const url = 'https://example.com' as URL;

sendEmail(email, url);  // OK
sendEmail(url, email);  // Error: types swapped
\`\`\`

## Discriminated Unions

Exhaustive type narrowing:

\`\`\`typescript
type Result<T, E> =
  | { success: true; data: T }
  | { success: false; error: E };

function handleResult<T, E>(result: Result<T, E>) {
  if (result.success) {
    // TypeScript knows: result.data exists
    console.log(result.data);
  } else {
    // TypeScript knows: result.error exists
    console.error(result.error);
  }
}
\`\`\`

### Exhaustiveness Checking

\`\`\`typescript
type Action =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'reset'; value: number };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case 'increment':
      return state + 1;
    case 'decrement':
      return state - 1;
    case 'reset':
      return action.value;
    default:
      // If we add a new action type and forget to handle it,
      // this line will cause a compile error
      const _exhaustive: never = action;
      return state;
  }
}
\`\`\`

## Type-Safe Builders

\`\`\`typescript
class QueryBuilder<Selected extends string = never> {
  private columns: string[] = [];
  private table: string = '';
  private conditions: string[] = [];

  select<T extends string>(
    ...columns: T[]
  ): QueryBuilder<Selected | T> {
    this.columns.push(...columns);
    return this as QueryBuilder<Selected | T>;
  }

  from(table: string): this {
    this.table = table;
    return this;
  }

  where(condition: string): this {
    this.conditions.push(condition);
    return this;
  }

  execute(): Record<Selected, unknown>[] {
    // Execute query...
    return [];
  }
}

const results = new QueryBuilder()
  .select('id', 'name', 'email')
  .from('users')
  .where('active = true')
  .execute();

// results is typed as: { id: unknown; name: unknown; email: unknown }[]
\`\`\`

## Utility Patterns

### DeepPartial

\`\`\`typescript
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object
    ? DeepPartial<T[K]>
    : T[K];
};

interface Config {
  server: {
    host: string;
    port: number;
  };
  database: {
    url: string;
    pool: {
      min: number;
      max: number;
    };
  };
}

function updateConfig(patch: DeepPartial<Config>) { ... }

// All nested properties are optional
updateConfig({ server: { port: 8080 } });
\`\`\`

These patterns make TypeScript a powerful tool for building maintainable systems at scale. Master them to write safer code.

---

*Premium TypeScript content for The New Post subscribers.*
    `.trim(),
    premium: true,
    author: "Emily Zhang",
    publishedAt: "2025-02-02",
    tags: ["typescript", "programming", "patterns"],
    readTime: "12 min read",
  },
  {
    slug: "machine-learning-infrastructure",
    title: "Machine Learning Infrastructure at Scale",
    excerpt: "Feature stores, model serving, and the infrastructure that powers production ML systems.",
    content: `
# Machine Learning Infrastructure at Scale

The gap between a Jupyter notebook and production ML is vast. Here's how organizations bridge it with proper infrastructure.

## The ML Infrastructure Stack

\`\`\`
┌─────────────────────────────────────────────┐
│              Model Serving                   │
│         (inference at scale)                │
├─────────────────────────────────────────────┤
│              Model Registry                  │
│        (versioning, metadata)               │
├─────────────────────────────────────────────┤
│            Training Pipeline                 │
│         (experiments, HPO)                  │
├─────────────────────────────────────────────┤
│             Feature Store                    │
│        (features, transformations)          │
├─────────────────────────────────────────────┤
│              Data Platform                   │
│         (storage, processing)               │
└─────────────────────────────────────────────┘
\`\`\`

## Feature Stores

### The Problem

Without a feature store:
- Data scientists compute features in notebooks
- Engineers recompute in production (differently)
- Feature drift, training-serving skew
- Duplicate work across teams

### The Solution

\`\`\`python
from feast import FeatureStore

# Define features once
driver_stats = FeatureView(
    name="driver_stats",
    entities=["driver_id"],
    ttl=timedelta(days=1),
    schema=[
        Field(name="avg_rating", dtype=Float32),
        Field(name="trips_completed", dtype=Int64),
        Field(name="acceptance_rate", dtype=Float32),
    ],
    source=BigQuerySource(
        table="project.dataset.driver_stats",
        timestamp_field="event_timestamp",
    ),
)

# Training: get historical features
training_df = store.get_historical_features(
    entity_df=entity_df,
    features=[
        "driver_stats:avg_rating",
        "driver_stats:trips_completed",
    ],
).to_df()

# Serving: get online features (low latency)
online_features = store.get_online_features(
    entity_rows=[{"driver_id": 123}],
    features=[
        "driver_stats:avg_rating",
        "driver_stats:trips_completed",
    ],
).to_dict()
\`\`\`

Popular feature stores:
- **Feast**: Open source, flexible
- **Tecton**: Managed, enterprise features
- **Databricks Feature Store**: Integrated with Databricks
- **Amazon SageMaker Feature Store**: AWS native

## Training Infrastructure

### Experiment Tracking

\`\`\`python
import mlflow

with mlflow.start_run():
    # Log parameters
    mlflow.log_param("learning_rate", 0.01)
    mlflow.log_param("epochs", 100)

    # Train model
    model = train(...)

    # Log metrics
    mlflow.log_metric("accuracy", 0.92)
    mlflow.log_metric("f1_score", 0.89)

    # Log model artifact
    mlflow.sklearn.log_model(model, "model")
\`\`\`

### Distributed Training

For large models that don't fit on one GPU:

\`\`\`python
# PyTorch Distributed Data Parallel
import torch.distributed as dist
from torch.nn.parallel import DistributedDataParallel

dist.init_process_group("nccl")
model = DistributedDataParallel(model)

# Each GPU processes different data batches
for batch in dataloader:
    loss = model(batch)
    loss.backward()
    optimizer.step()
\`\`\`

Infrastructure options:
- **Kubernetes + GPUs**: Flexible, complex
- **Ray Train**: Distributed training framework
- **SageMaker Training**: Managed AWS
- **Vertex AI Training**: Managed GCP

### Hyperparameter Optimization

\`\`\`python
from optuna import create_study

def objective(trial):
    lr = trial.suggest_loguniform("lr", 1e-5, 1e-1)
    layers = trial.suggest_int("layers", 1, 5)

    model = build_model(lr=lr, layers=layers)
    accuracy = train_and_evaluate(model)

    return accuracy

study = create_study(direction="maximize")
study.optimize(objective, n_trials=100)

print(study.best_params)
\`\`\`

## Model Registry

Version and track models:

\`\`\`python
from mlflow.tracking import MlflowClient

client = MlflowClient()

# Register model
mlflow.register_model(
    "runs:/abc123/model",
    "fraud-detection-model"
)

# Transition to production
client.transition_model_version_stage(
    name="fraud-detection-model",
    version=3,
    stage="Production"
)

# Load production model
model = mlflow.pyfunc.load_model(
    "models:/fraud-detection-model/Production"
)
\`\`\`

## Model Serving

### Batch Inference

For non-real-time predictions:

\`\`\`python
# Spark batch scoring
predictions = spark.sql("""
    SELECT
        user_id,
        model_udf(features) as prediction
    FROM user_features
""")

predictions.write.parquet("s3://bucket/predictions/")
\`\`\`

### Real-Time Inference

For low-latency predictions:

\`\`\`python
# FastAPI serving
from fastapi import FastAPI
import mlflow

app = FastAPI()
model = mlflow.pyfunc.load_model("models:/my-model/Production")

@app.post("/predict")
async def predict(request: PredictRequest):
    features = preprocess(request)
    prediction = model.predict(features)
    return {"prediction": prediction.tolist()}
\`\`\`

### Serving Infrastructure

| Solution | Latency | Throughput | Complexity |
|----------|---------|------------|------------|
| Flask/FastAPI | Medium | Low | Low |
| TensorFlow Serving | Low | High | Medium |
| Triton Inference Server | Very Low | Very High | High |
| BentoML | Low | Medium | Low |
| Ray Serve | Low | High | Medium |

### GPU Inference Optimization

\`\`\`python
# TensorRT optimization
import tensorrt as trt

# Convert model to TensorRT
builder = trt.Builder(logger)
network = builder.create_network()
parser = trt.OnnxParser(network, logger)
parser.parse(onnx_model)

config = builder.create_builder_config()
config.max_workspace_size = 1 << 30  # 1GB

engine = builder.build_engine(network, config)
# 2-10x speedup typical
\`\`\`

## Monitoring and Observability

### Data Drift Detection

\`\`\`python
from evidently import ColumnDriftMetric
from evidently.report import Report

report = Report(metrics=[
    ColumnDriftMetric(column_name="feature_1"),
    ColumnDriftMetric(column_name="feature_2"),
])

report.run(
    reference_data=training_data,
    current_data=production_data
)

# Alert if significant drift detected
if report.as_dict()["metrics"][0]["result"]["drift_detected"]:
    send_alert("Feature drift detected!")
\`\`\`

### Model Performance Monitoring

\`\`\`python
# Log predictions with ground truth
predictions_table.insert({
    "timestamp": datetime.now(),
    "input_features": features,
    "prediction": prediction,
    "model_version": "v1.2.3",
    # Ground truth added later via feedback loop
})

# Periodic evaluation
recent_predictions = query_last_7_days()
with_labels = join_ground_truth(recent_predictions)
metrics = evaluate(with_labels)

if metrics["accuracy"] < threshold:
    trigger_retraining()
\`\`\`

## Production Checklist

- [ ] Feature computation is identical training/serving
- [ ] Model versioning with rollback capability
- [ ] A/B testing or shadow mode deployment
- [ ] Latency and throughput monitoring
- [ ] Data drift detection
- [ ] Model performance tracking
- [ ] Automated retraining pipeline
- [ ] Resource autoscaling

ML infrastructure is complex but essential. Invest early to scale effectively.

---

*Premium ML infrastructure content for The New Post subscribers.*
    `.trim(),
    premium: true,
    author: "Dr. Andrew Liu",
    publishedAt: "2025-02-04",
    tags: ["machine-learning", "infrastructure", "mlops"],
    readTime: "14 min read",
  },
  {
    slug: "modern-cryptography-practice",
    title: "Modern Cryptography in Practice: What Developers Need to Know",
    excerpt: "AES-GCM, Ed25519, key derivation, and avoiding common cryptographic mistakes.",
    content: `
# Modern Cryptography in Practice: What Developers Need to Know

Cryptography is hard to get right. Here's what developers need to know to use it correctly—and what mistakes to avoid.

## The Golden Rules

1. **Never roll your own crypto**: Use established libraries
2. **Use high-level APIs**: Avoid raw primitives when possible
3. **Keep secrets secret**: Key management is critical
4. **Upgrade algorithms**: Crypto has a shelf life

## Symmetric Encryption: AES-GCM

For encrypting data with a shared key:

\`\`\`python
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import os

# Generate a random 256-bit key
key = AESGCM.generate_key(bit_length=256)

# Encrypt
aesgcm = AESGCM(key)
nonce = os.urandom(12)  # MUST be unique per encryption
ciphertext = aesgcm.encrypt(nonce, plaintext, associated_data)

# Decrypt
plaintext = aesgcm.decrypt(nonce, ciphertext, associated_data)
\`\`\`

**Critical**: Never reuse a nonce with the same key. Use random nonces or a counter.

**Associated data**: Authenticated but not encrypted. Use for headers, metadata.

### When to Use

- Encrypting data at rest
- Encrypting data in transit (if TLS isn't available)
- Database field encryption
- File encryption

## Password Hashing: Argon2

For storing passwords:

\`\`\`python
from argon2 import PasswordHasher

ph = PasswordHasher()

# Hash password
hash = ph.hash("user_password")
# Result: $argon2id$v=19$m=65536,t=3,p=4$salt$hash

# Verify password
try:
    ph.verify(hash, "user_password")
    # Password correct
except argon2.exceptions.VerifyMismatchError:
    # Password incorrect
\`\`\`

**Never use**: MD5, SHA-1, SHA-256 alone for passwords.

**Why Argon2**: Memory-hard, resistant to GPU attacks, winner of Password Hashing Competition.

### Configuration

\`\`\`python
ph = PasswordHasher(
    time_cost=3,        # Iterations
    memory_cost=65536,  # 64MB
    parallelism=4,      # Threads
    hash_len=32,
    salt_len=16,
)
\`\`\`

Tune parameters so hashing takes 100-500ms on your server.

## Key Derivation: HKDF

For deriving keys from a master key:

\`\`\`python
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes

# Derive an encryption key from a master key
hkdf = HKDF(
    algorithm=hashes.SHA256(),
    length=32,
    salt=salt,  # Optional but recommended
    info=b"encryption-key",  # Context-specific
)
encryption_key = hkdf.derive(master_key)

# Derive a separate MAC key
hkdf_mac = HKDF(
    algorithm=hashes.SHA256(),
    length=32,
    salt=salt,
    info=b"mac-key",
)
mac_key = hkdf_mac.derive(master_key)
\`\`\`

**Use case**: One master secret → multiple purpose-specific keys.

## Digital Signatures: Ed25519

For signing data:

\`\`\`python
from cryptography.hazmat.primitives.asymmetric.ed25519 import (
    Ed25519PrivateKey
)

# Generate key pair
private_key = Ed25519PrivateKey.generate()
public_key = private_key.public_key()

# Sign
signature = private_key.sign(message)

# Verify
try:
    public_key.verify(signature, message)
    # Valid signature
except InvalidSignature:
    # Invalid signature
\`\`\`

**Why Ed25519**: Fast, secure, small keys and signatures, no random number needed for signing.

### Use Cases

- API request signing
- JWT tokens
- Code signing
- Document signing

## Public Key Encryption: X25519 + AES-GCM

For encrypting to a public key:

\`\`\`python
from cryptography.hazmat.primitives.asymmetric.x25519 import (
    X25519PrivateKey, X25519PublicKey
)

# Recipient generates key pair
recipient_private = X25519PrivateKey.generate()
recipient_public = recipient_private.public_key()

# Sender encrypts
sender_private = X25519PrivateKey.generate()
shared_key = sender_private.exchange(recipient_public)

# Derive encryption key from shared secret
encryption_key = HKDF(...).derive(shared_key)

# Encrypt with AES-GCM
ciphertext = aesgcm.encrypt(nonce, plaintext, None)

# Send: sender_public + nonce + ciphertext
\`\`\`

This is ECIES (Elliptic Curve Integrated Encryption Scheme) pattern.

## Common Mistakes

### 1. ECB Mode

\`\`\`python
# WRONG - ECB leaks patterns
cipher = AES.new(key, AES.MODE_ECB)

# RIGHT - Use GCM or CBC with HMAC
cipher = AESGCM(key)
\`\`\`

### 2. Non-Random IVs

\`\`\`python
# WRONG - predictable IV
iv = b'0' * 16

# RIGHT - random IV
iv = os.urandom(16)
\`\`\`

### 3. Timing Attacks

\`\`\`python
# WRONG - early exit on mismatch
def verify(a, b):
    if len(a) != len(b):
        return False
    for x, y in zip(a, b):
        if x != y:
            return False  # Timing leak!
    return True

# RIGHT - constant time comparison
import hmac
def verify(a, b):
    return hmac.compare_digest(a, b)
\`\`\`

### 4. Encrypt-Then-MAC (Wrong Order)

\`\`\`python
# WRONG - MAC then encrypt
mac = hmac(key_mac, plaintext)
ciphertext = encrypt(key_enc, plaintext + mac)

# RIGHT - encrypt then MAC
ciphertext = encrypt(key_enc, plaintext)
mac = hmac(key_mac, ciphertext)

# BETTER - use authenticated encryption (AES-GCM)
\`\`\`

### 5. Hardcoded Keys

\`\`\`python
# WRONG
key = b'my-secret-key-32'

# RIGHT - load from secure storage
key = get_secret_from_vault("encryption-key")
\`\`\`

## Algorithm Selection Guide

| Purpose | Recommended | Avoid |
|---------|-------------|-------|
| Symmetric encryption | AES-256-GCM, ChaCha20-Poly1305 | DES, 3DES, ECB mode |
| Password hashing | Argon2id, bcrypt | MD5, SHA-1, plain SHA-256 |
| Key derivation | HKDF, PBKDF2 | Custom KDF |
| Signing | Ed25519, ECDSA P-256 | RSA-1024, DSA |
| Key exchange | X25519, ECDH P-256 | DH with small primes |
| Hashing | SHA-256, SHA-3, BLAKE3 | MD5, SHA-1 |

## Library Recommendations

| Language | Library |
|----------|---------|
| Python | cryptography, PyNaCl |
| JavaScript | libsodium-wrappers |
| Go | stdlib crypto |
| Rust | ring, RustCrypto |
| Java | Tink, BouncyCastle |

Use libsodium/NaCl-based libraries when possible—they make safe choices by default.

## Key Management

The hardest part of cryptography:

1. **Generate keys properly**: Use CSPRNG (os.urandom)
2. **Store keys securely**: HSM, KMS, or encrypted at rest
3. **Rotate keys regularly**: Define rotation schedule
4. **Revoke compromised keys**: Have a process ready
5. **Audit key access**: Log who uses which keys

Cloud KMS options:
- AWS KMS
- Google Cloud KMS
- Azure Key Vault
- HashiCorp Vault

Cryptography is a tool. Use it correctly, and it protects your data. Use it incorrectly, and you get false confidence.

---

*Premium security content for The New Post subscribers.*
    `.trim(),
    premium: true,
    author: "Dr. Patricia Wong",
    publishedAt: "2025-02-06",
    tags: ["cryptography", "security", "engineering"],
    readTime: "13 min read",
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
