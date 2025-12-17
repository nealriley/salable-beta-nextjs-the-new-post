# Salable Beta Demo Server

An interactive demo server and AI agent toolkit for integrating with the [Salable](https://salable.app) billing/subscription platform. This project provides both a working demo server for testing checkout flows and webhooks, plus comprehensive documentation designed for AI agents (Claude Code, ChatGPT, etc.) to help build Salable integrations.

## What This Project Does

This toolkit enables you to:

1. **Test Salable integrations locally** - A Node.js server with automatic ngrok tunneling for webhook testing
2. **Generate checkout links** - Interactive UI to select plans and create Stripe checkout sessions
3. **Verify entitlements** - Check what features a user has access to after subscribing
4. **Monitor webhooks** - Live view of subscription events as they happen
5. **Work with AI agents** - Comprehensive documentation (CLAUDE.md/AGENTS.md) that AI coding assistants can use to help build Salable integrations

## What is Salable?

[Salable](https://salable.app) is a billing and subscription management platform that handles:
- **Products & Plans** - Define what you're selling and at what price
- **Entitlements** - Feature flags that control what users can access based on their subscription
- **Checkout** - Stripe-powered payment flows
- **Webhooks** - Real-time notifications when subscriptions change

**Key Concepts:**
- **Owner** - Who pays (e.g., a company or organization ID from your system)
- **Grantee** - Who uses the product (e.g., a user ID from your system)
- **Entitlement** - A feature flag like `api_access` or `premium_support` that you check in your code

## Quick Start

### Step 1: Get a Salable Account

1. Go to [beta.salable.app](https://beta.salable.app) and sign up/log in
2. You'll land on the dashboard where you can create products and plans

### Step 2: Get Your API Key

1. In the Salable dashboard, go to **Settings → API Keys**
2. Click **Create API Key**
3. Choose **TEST** mode for development (uses Stripe test mode - no real charges)
4. Copy the generated key (it looks like `sal_test_xxxxxxxxxxxx=`)

> **TEST vs LIVE Keys:**
> - **TEST keys** (`sal_test_...`) - Use Stripe test mode, fake payments with test cards
> - **LIVE keys** (`sal_live_...`) - Real payments, real money
>
> Always use TEST keys during development!

### Step 3: Create a Product and Plan in Salable

Before the demo server can show checkout options, you need at least one product with a plan:

**Option A: Use the Salable Dashboard**
1. Go to **Products → Create Product**
2. Add a plan with pricing (e.g., "Pro Plan" at $29/month)
3. Assign entitlements to the plan (e.g., `api_access`, `priority_support`)

**Option B: Use AI Agents**
The `CLAUDE.md` and `AGENTS.md` files contain complete API documentation. Ask an AI agent:
> "Read CLAUDE.md and help me create a product called 'My SaaS' with a free tier and a $29/month pro plan"

### Step 4: Install and Run the Demo Server

```bash
# Clone the repository
git clone https://github.com/Salable/salable-beta-agent-demo.git
cd salable-beta-agent-demo

# Install dependencies
npm install

# Create your API key file (paste your key, no quotes)
echo "sal_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxx=" > .salable-key

# (Optional) Set ngrok token for webhook testing
export NGROK_AUTHTOKEN=your_ngrok_auth_token

# Start the server
node server.js
```

### Step 5: Test a Checkout

1. Open `http://localhost:3000/checkout` in your browser
2. Select a plan from your Salable account
3. Click **Generate Checkout Link**
4. Complete checkout with test card: `4242 4242 4242 4242` (any expiry, any CVC)
5. Check entitlements at `http://localhost:3000/check/test_user_123`

### First Run Output

```
========================================
  Salable Demo Server
========================================

  Local:  http://localhost:3000
  Public: https://xxxx-xx-xx-xx-xx.ngrok-free.app

  Pages:
    /              - Status & webhook events
    /checkout      - Generate checkout links
    /check         - Check entitlements
========================================
```

## Project Structure

| File | Description |
|------|-------------|
| `server.js` | Main demo server with ngrok integration, checkout UI, and webhook receiver |
| `README.md` | This file - setup instructions and usage guide |
| `CLAUDE.md` | Comprehensive Salable API documentation for Claude Code |
| `AGENTS.md` | Same documentation for ChatGPT and other AI agents |
| `package.json` | Node.js dependencies (@ngrok/ngrok) |
| `.salable-key` | Your API key file (create manually, not committed) |
| `.salable-key.example` | Example showing the key file format |
| `.gitignore` | Excludes sensitive files from version control |

## Demo Server Routes

### Web Pages

| Route | Description |
|-------|-------------|
| `GET /` | **Status Dashboard** - Live webhook event viewer with auto-refresh (5 seconds). Shows all received webhook events with full JSON payloads. |
| `GET /checkout` | **Checkout Generator** - Interactive UI to select from available plans, configure grantee/owner IDs, and generate Stripe checkout links. |
| `GET /check` | **Entitlement Checker** - Form to enter a grantee ID and see their active entitlements. |
| `GET /check/:granteeId` | **Direct Entitlement Check** - Check entitlements for a specific grantee ID directly via URL. |

### API Endpoints

| Route | Description |
|-------|-------------|
| `POST /webhook` | **Webhook Receiver** - Accepts POST requests from Salable webhook events. Events are stored in memory and displayed on the status page. |
| `GET /success` | **Checkout Success** - Redirect target after successful checkout. Shows success message and link to check entitlements. |
| `GET /cancel` | **Checkout Cancel** - Redirect target when user cancels checkout. |

## Configuration

### API Key File Format

The `.salable-key` file must contain your API key in a specific format:

```bash
# Correct - just the key, nothing else
sal_test_abcdefghijklmnopqrstuvwxyz1234567890=

# Wrong - don't use quotes
"sal_test_abcdefghijklmnopqrstuvwxyz1234567890="

# Wrong - don't add extra whitespace or newlines
sal_test_abcdefghijklmnopqrstuvwxyz1234567890=

```

**Why the format matters:** The key ends with `=` (base64 padding) which can cause shell escaping issues. The server reads the file directly, so keep it simple.

You can copy the example file and edit it:
```bash
cp .salable-key.example .salable-key
# Then edit .salable-key with your actual key
```

### ngrok Setup (Optional, for Webhooks)

To receive webhooks locally, you need ngrok:

1. Sign up at [ngrok.com](https://ngrok.com) (free tier works)
2. Get your auth token from [dashboard.ngrok.com/get-started/your-authtoken](https://dashboard.ngrok.com/get-started/your-authtoken)
3. Set the environment variable:

```bash
# Add to your shell profile for persistence
export NGROK_AUTHTOKEN=your_auth_token_here
```

The server automatically creates an ngrok tunnel on startup when the token is set.

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Local server port |
| `NGROK_AUTHTOKEN` | (none) | ngrok authentication token |

## Usage Workflows

### Testing a Checkout Flow

1. **Start the server:**
   ```bash
   node server.js
   ```

2. **Register a webhook** (use the public ngrok URL from server output):
   ```bash
   cat .salable-key | xargs -I{} curl -s -X POST "https://beta.salable.app/api/webhooks" \
     -H "Authorization: Bearer {}" \
     -H "Content-Type: application/json" \
     -d '{
       "url": "https://YOUR-NGROK-URL.ngrok-free.app/webhook",
       "events": ["subscription_created", "subscription_updated", "subscription_cancelled"]
     }'
   ```

3. **Open the checkout page:** Navigate to `http://localhost:3000/checkout`

4. **Select a plan** and configure the grantee/owner IDs

5. **Click "Generate Checkout Link"** and complete checkout with test card:
   - Card: `4242 4242 4242 4242`
   - Expiry: Any future date (e.g., `12/34`)
   - CVC: Any 3 digits (e.g., `123`)

6. **Verify the webhook** arrived at `http://localhost:3000/`

7. **Check entitlements** at `http://localhost:3000/check/your_grantee_id`

### Using with AI Agents

The `CLAUDE.md` and `AGENTS.md` files contain comprehensive documentation designed for AI coding assistants. When working with Claude Code, ChatGPT, or other AI agents:

1. Point the AI to read `CLAUDE.md` (for Claude) or `AGENTS.md` (for other agents)
2. The documentation covers:
   - Product monetization planning
   - API build order and dependencies
   - All API endpoints with examples
   - Pricing model configurations
   - Common pitfalls and troubleshooting

**Example prompt for AI agents:**
> "Read CLAUDE.md and help me create a new SaaS product with a free tier and a $29/month pro plan. I want to gate the 'api_access' and 'priority_support' features."

## How the Demo Server Works

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Demo Server (server.js)                   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────────┐ │
│  │   Status    │    │  Checkout   │    │   Entitlement   │ │
│  │   Page (/)  │    │   Page      │    │   Checker       │ │
│  │             │    │ (/checkout) │    │   (/check)      │ │
│  │ - Webhook   │    │             │    │                 │ │
│  │   events    │    │ - Plan list │    │ - Grantee ID    │ │
│  │ - Tunnel    │    │ - ID config │    │   lookup        │ │
│  │   status    │    │ - Link gen  │    │ - Feature list  │ │
│  └─────────────┘    └─────────────┘    └─────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                  Webhook Receiver                       ││
│  │                   POST /webhook                         ││
│  │  - Stores events in memory (max 50)                     ││
│  │  - Displays on status page                              ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                   ngrok Tunnel                          ││
│  │  - Auto-starts when NGROK_AUTHTOKEN is set              ││
│  │  - Provides public URL for webhooks                     ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │     Salable Beta API          │
              │  beta.salable.app             │
              │                               │
              │  - Plans & Products           │
              │  - Cart & Checkout            │
              │  - Entitlements               │
              │  - Webhooks                   │
              └───────────────────────────────┘
```

### Key Components

**API Key Loading (`getApiKey()`):**
Reads the `.salable-key` file from the current working directory. Returns `null` and logs an error if the file doesn't exist.

**Salable API Client (`salableRequest()`):**
Makes authenticated HTTPS requests to the Salable API. Handles JSON parsing and supports GET, POST, PUT, and DELETE methods.

**Plan Caching (`getPlans()`):**
Fetches available plans from Salable and caches them in memory to avoid repeated API calls.

**Checkout Link Generation (`generateCheckoutLink()`):**
Implements the Cart API flow:
1. Creates a cart with owner, interval, and currency
2. Adds the selected plan to the cart
3. Generates a checkout URL with success/cancel redirects

**Webhook Storage:**
Events are stored in an in-memory array (max 50 events, FIFO). This is for demo purposes only - production applications should persist webhooks to a database.

**ngrok Integration (`startNgrokTunnel()`):**
Automatically establishes a public tunnel when the ngrok SDK is installed and `NGROK_AUTHTOKEN` is set. Handles graceful shutdown on SIGINT/SIGTERM.

## Test Cards

When testing checkouts in TEST mode:

| Card Number | Result |
|-------------|--------|
| `4242 4242 4242 4242` | Success |
| `4000 0000 0000 0002` | Declined |
| `4000 0000 0000 3220` | Requires 3D Secure |

For all test cards, use any future expiry date, any 3-digit CVC, and any valid ZIP code.

## Troubleshooting

### "API key not found" Error
- Ensure `.salable-key` file exists in the project root
- Check the file contains only the key (no quotes, no extra whitespace)

### ngrok Tunnel Not Starting
- Verify `NGROK_AUTHTOKEN` environment variable is set
- Check you've run `npm install` to get the @ngrok/ngrok package
- Look for error messages in the server output

### Webhooks Not Arriving
- Ensure ngrok tunnel is active (check server output for public URL)
- Verify webhook is registered: `GET https://beta.salable.app/api/webhooks`
- Check the webhook URL matches the current ngrok tunnel URL
- ngrok URLs change each time you restart the server

### Checkout Links Don't Work
- Verify plans exist in your Salable account
- Check you're using a TEST API key for test checkouts
- Ensure successUrl and cancelUrl are valid URLs

### Entitlements Not Showing After Checkout
- Check the webhook was received (status page should show `subscription_created`)
- Verify the granteeId matches what was used during checkout
- Ensure entitlements are assigned to the plan in Salable

## Development

### Running in Development

```bash
# Watch mode (requires nodemon)
npx nodemon server.js

# Or just run directly
node server.js
```

### Customizing the Server

The server is a single-file Node.js application with no external dependencies beyond @ngrok/ngrok. Key customization points:

- **Port:** Set `PORT` environment variable
- **Default IDs:** Modify `DEFAULT_GRANTEE_ID` and `DEFAULT_OWNER_ID` constants
- **Styling:** Edit the `commonStyles` constant for CSS changes
- **Max Events:** Adjust `MAX_EVENTS` constant for webhook history size

## Related Documentation

- **CLAUDE.md / AGENTS.md** - Comprehensive Salable API documentation for AI agents
- **Salable Beta Dashboard** - [beta.salable.app](https://beta.salable.app)
- **Salable Documentation** - [beta.salable.app/docs](https://beta.salable.app/docs)
- **ngrok Documentation** - [ngrok.com/docs](https://ngrok.com/docs)

## License

MIT
