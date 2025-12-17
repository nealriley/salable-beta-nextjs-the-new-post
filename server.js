#!/usr/bin/env node
/**
 * Salable Demo Server
 * Node.js HTTP server with integrated ngrok tunnel for testing webhooks and checkout flows.
 * 
 * Usage: node server.js
 * Environment:
 *   PORT=3000 (default)
 *   NGROK_AUTHTOKEN - ngrok auth token (or set in ~/.ngrok2/ngrok.yml)
 * 
 * Requires:
 *   - .salable-key file with API key
 *   - npm install @ngrok/ngrok (for tunnel support)
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const { URL, URLSearchParams } = require('url');

const PORT = process.env.PORT || 3000;
const SALABLE_API_BASE = 'https://beta.salable.app';
const DEFAULT_GRANTEE_ID = 'test_user_123';
const DEFAULT_OWNER_ID = 'test_org_456';

// In-memory storage
const webhookEvents = [];
const MAX_EVENTS = 50;
let ngrokUrl = null;
let cachedPlans = null;

// Read API key from .salable-key file
function getApiKey() {
  const keyPath = path.join(process.cwd(), '.salable-key');
  try {
    return fs.readFileSync(keyPath, 'utf8').trim();
  } catch (err) {
    console.error('Error: .salable-key file not found. Create it with your Salable API key.');
    return null;
  }
}

// Parse JSON body from request
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        // Try URL-encoded form data
        try {
          const params = new URLSearchParams(body);
          const obj = {};
          for (const [key, value] of params) {
            obj[key] = value;
          }
          resolve(obj);
        } catch (e2) {
          resolve({ raw: body });
        }
      }
    });
    req.on('error', reject);
  });
}

// Make HTTPS request to Salable API
function salableRequest(apiPath, apiKey, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(apiPath, SALABLE_API_BASE);
    const options = {
      hostname: url.hostname,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    };
    
    const req = https.request(options, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve({ raw: data });
        }
      });
    });
    
    req.on('error', reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

// Fetch available plans
async function getPlans(apiKey) {
  if (cachedPlans) return cachedPlans;
  try {
    const result = await salableRequest('/api/plans', apiKey);
    if (result.data) {
      cachedPlans = result.data;
      return cachedPlans;
    }
  } catch (err) {
    console.error('Error fetching plans:', err.message);
  }
  return [];
}

// Generate checkout link
async function generateCheckoutLink(apiKey, planId, granteeId, ownerId) {
  const baseUrl = ngrokUrl || `http://localhost:${PORT}`;
  
  // Create cart
  const cartResult = await salableRequest('/api/carts', apiKey, 'POST', {
    owner: ownerId,
    interval: 'month',
    intervalCount: 1,
    currency: 'USD'
  });
  
  if (!cartResult.data?.id) {
    throw new Error('Failed to create cart: ' + JSON.stringify(cartResult));
  }
  
  const cartId = cartResult.data.id;
  
  // Add plan to cart
  const cartItemResult = await salableRequest('/api/cart-items', apiKey, 'POST', {
    planId: planId,
    cartId: cartId,
    grantee: granteeId,
    interval: 'month',
    intervalCount: 1
  });
  
  if (!cartItemResult.data?.id) {
    throw new Error('Failed to add plan to cart: ' + JSON.stringify(cartItemResult));
  }
  
  // Generate checkout link
  const checkoutResult = await salableRequest(`/api/carts/${cartId}/checkout`, apiKey, 'POST', {
    successUrl: `${baseUrl}/success?granteeId=${encodeURIComponent(granteeId)}`,
    cancelUrl: `${baseUrl}/cancel`
  });
  
  if (!checkoutResult.data?.url) {
    throw new Error('Failed to generate checkout link: ' + JSON.stringify(checkoutResult));
  }
  
  return checkoutResult.data.url;
}

// Common styles
const commonStyles = `
  body { font-family: system-ui, sans-serif; max-width: 900px; margin: 40px auto; padding: 20px; background: #fafafa; }
  h1 { color: #333; margin-bottom: 10px; }
  h2 { color: #555; border-bottom: 2px solid #e0e0e0; padding-bottom: 10px; }
  a { color: #1976d2; text-decoration: none; }
  a:hover { text-decoration: underline; }
  .nav { background: #333; padding: 15px 20px; border-radius: 8px; margin-bottom: 20px; }
  .nav a { color: #fff; margin-right: 20px; font-weight: 500; }
  .nav a:hover { color: #90caf9; }
  .card { background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); margin-bottom: 20px; }
  .status { padding: 12px; background: #e8f5e9; border-radius: 4px; margin: 15px 0; }
  .tunnel { padding: 12px; background: #e3f2fd; border-radius: 4px; margin: 10px 0; }
  .tunnel.warning { background: #fff3e0; }
  .tunnel a { color: #1565c0; font-weight: bold; }
  .event { background: #f5f5f5; padding: 15px; margin: 10px 0; border-radius: 4px; border-left: 4px solid #2196f3; }
  code { display: block; white-space: pre-wrap; font-size: 12px; margin-top: 10px; font-family: 'Monaco', 'Consolas', monospace; }
  pre { background: #f5f5f5; padding: 20px; border-radius: 4px; overflow: auto; }
  .btn { display: inline-block; padding: 12px 24px; background: #1976d2; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 500; text-decoration: none; }
  .btn:hover { background: #1565c0; text-decoration: none; }
  .btn-success { background: #2e7d32; }
  .btn-success:hover { background: #1b5e20; }
  input, select { padding: 10px 14px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; width: 100%; box-sizing: border-box; }
  input:focus, select:focus { outline: none; border-color: #1976d2; box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1); }
  label { display: block; margin-bottom: 6px; font-weight: 500; color: #555; }
  .form-group { margin-bottom: 20px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
  .plan-card { background: #fff; border: 2px solid #e0e0e0; border-radius: 8px; padding: 20px; cursor: pointer; transition: all 0.2s; }
  .plan-card:hover { border-color: #1976d2; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
  .plan-card.selected { border-color: #1976d2; background: #e3f2fd; }
  .plan-card h3 { margin: 0 0 10px 0; color: #333; }
  .plan-card .price { font-size: 24px; font-weight: bold; color: #1976d2; }
  .plan-card .features { font-size: 13px; color: #666; margin-top: 10px; }
  .entitlement-list { list-style: none; padding: 0; margin: 0; }
  .entitlement-list li { padding: 8px 12px; background: #e8f5e9; margin: 5px 0; border-radius: 4px; display: flex; align-items: center; }
  .entitlement-list li::before { content: "✓"; color: #2e7d32; font-weight: bold; margin-right: 10px; }
  .no-entitlements { padding: 20px; background: #fff3e0; border-radius: 4px; color: #e65100; }
  .test-card { background: #fffde7; padding: 15px; border-radius: 6px; border-left: 4px solid #fbc02d; margin: 15px 0; }
  .test-card code { background: #fff; padding: 4px 8px; border-radius: 4px; display: inline; }
`;

// Navigation bar
function navBar(current) {
  const links = [
    { href: '/', label: 'Status' },
    { href: '/checkout', label: 'Checkout' },
    { href: '/check', label: 'Check Entitlements' }
  ];
  return `<nav class="nav">${links.map(l => 
    `<a href="${l.href}" style="${current === l.href ? 'color: #90caf9;' : ''}">${l.label}</a>`
  ).join('')}</nav>`;
}

// HTML template for status page
function statusPage() {
  const eventsHtml = webhookEvents.length === 0 
    ? '<p>No webhook events received yet. Complete a checkout to see events here.</p>'
    : webhookEvents.map((e, i) => `
      <div class="event">
        <strong>#${webhookEvents.length - i}</strong> - ${e.timestamp}<br>
        <code>${JSON.stringify(e.data, null, 2)}</code>
      </div>
    `).join('');

  const tunnelStatus = ngrokUrl 
    ? `<div class="tunnel">Public URL: <a href="${ngrokUrl}" target="_blank">${ngrokUrl}</a></div>`
    : '<div class="tunnel warning">ngrok tunnel not active. Install @ngrok/ngrok and set NGROK_AUTHTOKEN.</div>';

  return `<!DOCTYPE html>
<html>
<head>
  <title>Salable Demo Server</title>
  <meta http-equiv="refresh" content="5">
  <style>${commonStyles}</style>
</head>
<body>
  ${navBar('/')}
  <h1>Salable Demo Server</h1>
  <div class="status">Server running on port ${PORT}. Page auto-refreshes every 5 seconds.</div>
  ${tunnelStatus}
  
  <div class="card">
    <h2>Webhook Events (${webhookEvents.length})</h2>
    ${eventsHtml}
  </div>
</body>
</html>`;
}

// Checkout page
async function checkoutPage(apiKey, selectedPlanId = null, granteeId = DEFAULT_GRANTEE_ID, ownerId = DEFAULT_OWNER_ID, checkoutUrl = null, error = null) {
  const plans = await getPlans(apiKey);
  
  const plansHtml = plans.length === 0 
    ? '<p>No plans found. Create plans in the Salable dashboard first.</p>'
    : `<div class="grid">${plans.map(p => `
        <label class="plan-card ${selectedPlanId === p.id ? 'selected' : ''}">
          <input type="radio" name="planId" value="${p.id}" style="display:none;" ${selectedPlanId === p.id ? 'checked' : ''} onchange="this.form.submit()">
          <h3>${p.name}</h3>
          <div class="price">Select</div>
          <div class="features">Plan ID: ${p.id.substring(0, 20)}...</div>
        </label>
      `).join('')}</div>`;

  const checkoutSection = checkoutUrl ? `
    <div class="card" style="background: #e8f5e9;">
      <h2>Checkout Link Generated!</h2>
      <p><a href="${checkoutUrl}" target="_blank" class="btn btn-success">Open Checkout →</a></p>
      <p style="margin-top: 15px; font-size: 13px; color: #666;">Or copy this URL:</p>
      <input type="text" value="${checkoutUrl}" readonly onclick="this.select()" style="font-size: 12px;">
      
      <div class="test-card">
        <strong>Test Card Details:</strong><br>
        Card: <code>4242 4242 4242 4242</code><br>
        Expiry: <code>12/34</code> | CVC: <code>123</code> | ZIP: <code>12345</code>
      </div>
      
      <p style="margin-top: 15px;">After checkout, <a href="/check/${encodeURIComponent(granteeId)}">check entitlements for ${granteeId}</a></p>
    </div>
  ` : '';

  const errorSection = error ? `
    <div class="card" style="background: #ffebee; border-left: 4px solid #c62828;">
      <strong>Error:</strong> ${error}
    </div>
  ` : '';

  return `<!DOCTYPE html>
<html>
<head>
  <title>Checkout - Salable Demo</title>
  <style>${commonStyles}</style>
</head>
<body>
  ${navBar('/checkout')}
  <h1>Generate Checkout Link</h1>
  
  ${errorSection}
  ${checkoutSection}
  
  <form method="POST" action="/checkout" class="card">
    <h2>1. Select a Plan</h2>
    ${plansHtml}
    
    <h2 style="margin-top: 30px;">2. Configure Identity</h2>
    <div class="grid">
      <div class="form-group">
        <label for="granteeId">Grantee ID (who gets access)</label>
        <input type="text" id="granteeId" name="granteeId" value="${granteeId}" placeholder="e.g., user_123">
      </div>
      <div class="form-group">
        <label for="ownerId">Owner ID (who pays)</label>
        <input type="text" id="ownerId" name="ownerId" value="${ownerId}" placeholder="e.g., org_456">
      </div>
    </div>
    
    <h2 style="margin-top: 30px;">3. Generate Link</h2>
    <button type="submit" name="action" value="generate" class="btn" ${!selectedPlanId ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
      Generate Checkout Link
    </button>
    ${!selectedPlanId ? '<p style="color: #666; margin-top: 10px;">Select a plan above first</p>' : ''}
  </form>
</body>
</html>`;
}

// Check entitlements page (form)
function checkEntitlementsFormPage(granteeId = DEFAULT_GRANTEE_ID) {
  return `<!DOCTYPE html>
<html>
<head>
  <title>Check Entitlements - Salable Demo</title>
  <style>${commonStyles}</style>
</head>
<body>
  ${navBar('/check')}
  <h1>Check Entitlements</h1>
  
  <form method="GET" action="/check/submit" class="card">
    <div class="form-group">
      <label for="granteeId">Grantee ID</label>
      <input type="text" id="granteeId" name="granteeId" value="${granteeId}" placeholder="e.g., user_123">
    </div>
    <button type="submit" class="btn">Check Entitlements</button>
  </form>
</body>
</html>`;
}

// Entitlement check result page
function checkResultPage(granteeId, result) {
  const entitlements = result.data?.entitlements || [];
  
  const entitlementsHtml = entitlements.length === 0
    ? '<div class="no-entitlements">No entitlements found for this grantee. Complete a checkout first.</div>'
    : `<ul class="entitlement-list">${entitlements.map(e => `
        <li>
          <strong>${e.value}</strong>
          <span style="margin-left: auto; font-size: 12px; color: #666;">
            Expires: ${new Date(e.expiryDate).toLocaleDateString()}
          </span>
        </li>
      `).join('')}</ul>`;

  return `<!DOCTYPE html>
<html>
<head>
  <title>Entitlements - ${granteeId}</title>
  <style>${commonStyles}</style>
</head>
<body>
  ${navBar('/check')}
  <h1>Entitlement Check</h1>
  
  <div class="card">
    <h2>Grantee: ${granteeId}</h2>
    ${entitlementsHtml}
  </div>
  
  <div class="card">
    <h2>Raw Response</h2>
    <pre>${JSON.stringify(result, null, 2)}</pre>
  </div>
  
  <p><a href="/check">← Check another grantee</a> | <a href="/checkout">Generate new checkout →</a></p>
</body>
</html>`;
}

// Success page after checkout
function successPage(granteeId) {
  return `<!DOCTYPE html>
<html>
<head>
  <title>Checkout Success</title>
  <style>${commonStyles}
    .success-icon { color: #2e7d32; font-size: 64px; }
    .center { text-align: center; padding: 40px; }
  </style>
</head>
<body>
  ${navBar('')}
  <div class="card center">
    <div class="success-icon">✓</div>
    <h1>Checkout Successful!</h1>
    <p>Your subscription has been created.</p>
    
    <div style="margin: 30px 0;">
      <a href="/check/${encodeURIComponent(granteeId || DEFAULT_GRANTEE_ID)}" class="btn btn-success">Check Entitlements →</a>
    </div>
    
    <p><a href="/">View webhook events</a> | <a href="/checkout">New checkout</a></p>
  </div>
</body>
</html>`;
}

// Cancel page
function cancelPage() {
  return `<!DOCTYPE html>
<html>
<head>
  <title>Checkout Cancelled</title>
  <style>${commonStyles}
    .cancel-icon { color: #c62828; font-size: 64px; }
    .center { text-align: center; padding: 40px; }
  </style>
</head>
<body>
  ${navBar('')}
  <div class="card center">
    <div class="cancel-icon">✕</div>
    <h1>Checkout Cancelled</h1>
    <p>You cancelled the checkout process.</p>
    
    <div style="margin: 30px 0;">
      <a href="/checkout" class="btn">Try Again →</a>
    </div>
    
    <p><a href="/">Back to status page</a></p>
  </div>
</body>
</html>`;
}

// Request handler
async function handleRequest(req, res) {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;
  const apiKey = getApiKey();

  console.log(`${new Date().toISOString()} ${req.method} ${pathname}`);

  // GET / - Status page
  if (req.method === 'GET' && pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(statusPage());
    return;
  }

  // GET /checkout - Checkout form
  if (req.method === 'GET' && pathname === '/checkout') {
    if (!apiKey) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error: API key not found. Create .salable-key file.');
      return;
    }
    const planId = url.searchParams.get('planId');
    const granteeId = url.searchParams.get('granteeId') || DEFAULT_GRANTEE_ID;
    const ownerId = url.searchParams.get('ownerId') || DEFAULT_OWNER_ID;
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(await checkoutPage(apiKey, planId, granteeId, ownerId));
    return;
  }

  // POST /checkout - Generate checkout link
  if (req.method === 'POST' && pathname === '/checkout') {
    if (!apiKey) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error: API key not found. Create .salable-key file.');
      return;
    }
    
    const body = await parseBody(req);
    const planId = body.planId;
    const granteeId = body.granteeId || DEFAULT_GRANTEE_ID;
    const ownerId = body.ownerId || DEFAULT_OWNER_ID;
    
    if (!planId) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(await checkoutPage(apiKey, null, granteeId, ownerId, null, 'Please select a plan'));
      return;
    }
    
    try {
      const checkoutUrl = await generateCheckoutLink(apiKey, planId, granteeId, ownerId);
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(await checkoutPage(apiKey, planId, granteeId, ownerId, checkoutUrl));
    } catch (err) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(await checkoutPage(apiKey, planId, granteeId, ownerId, null, err.message));
    }
    return;
  }

  // POST /webhook - Receive webhook events
  if (req.method === 'POST' && pathname === '/webhook') {
    const body = await parseBody(req);
    webhookEvents.unshift({
      timestamp: new Date().toISOString(),
      data: body
    });
    if (webhookEvents.length > MAX_EVENTS) {
      webhookEvents.pop();
    }
    console.log('Webhook received:', JSON.stringify(body, null, 2));
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ received: true }));
    return;
  }

  // GET /success - Checkout success
  if (req.method === 'GET' && pathname === '/success') {
    const granteeId = url.searchParams.get('granteeId');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(successPage(granteeId));
    return;
  }

  // GET /cancel - Checkout cancelled
  if (req.method === 'GET' && pathname === '/cancel') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(cancelPage());
    return;
  }

  // GET /check - Entitlement check form
  if (req.method === 'GET' && pathname === '/check') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(checkEntitlementsFormPage());
    return;
  }

  // GET /check/submit - Redirect to check result
  if (req.method === 'GET' && pathname === '/check/submit') {
    const granteeId = url.searchParams.get('granteeId') || DEFAULT_GRANTEE_ID;
    res.writeHead(302, { 'Location': `/check/${encodeURIComponent(granteeId)}` });
    res.end();
    return;
  }

  // GET /check/:granteeId - Check entitlements result
  const checkMatch = pathname.match(/^\/check\/(.+)$/);
  if (req.method === 'GET' && checkMatch && checkMatch[1] !== 'submit') {
    const granteeId = decodeURIComponent(checkMatch[1]);
    
    if (!apiKey) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error: API key not found. Create .salable-key file.');
      return;
    }

    try {
      const result = await salableRequest(`/api/entitlements/check?granteeId=${encodeURIComponent(granteeId)}`, apiKey);
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(checkResultPage(granteeId, result));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end(`Error checking entitlements: ${err.message}`);
    }
    return;
  }

  // 404 for everything else
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
}

// Start ngrok tunnel
async function startNgrokTunnel() {
  try {
    const ngrok = require('@ngrok/ngrok');
    
    console.log('Starting ngrok tunnel...');
    const listener = await ngrok.forward({
      addr: PORT,
      authtoken_from_env: true
    });
    
    ngrokUrl = listener.url();
    console.log(`ngrok tunnel established: ${ngrokUrl}`);
    
    return listener;
  } catch (err) {
    if (err.code === 'MODULE_NOT_FOUND') {
      console.log('\nngrok SDK not installed. Running in local-only mode.');
      console.log('To enable public tunnel, run: npm install @ngrok/ngrok');
      console.log('And set NGROK_AUTHTOKEN environment variable.\n');
    } else {
      console.error('ngrok error:', err.message);
      console.log('Running in local-only mode.\n');
    }
    return null;
  }
}

// Main startup
async function main() {
  const server = http.createServer(handleRequest);
  
  server.listen(PORT, async () => {
    console.log(`
========================================
  Salable Demo Server
========================================
  
  Local:  http://localhost:${PORT}
`);
    
    const listener = await startNgrokTunnel();
    
    if (ngrokUrl) {
      console.log(`  Public: ${ngrokUrl}
  
  Pages:
    /              - Status & webhook events
    /checkout      - Generate checkout links
    /check         - Check entitlements
  
  Endpoints:
    POST /webhook  - Webhook receiver
    GET  /success  - Checkout success redirect
    GET  /cancel   - Checkout cancel redirect
  
========================================
`);
    } else {
      console.log(`
  Pages:
    /              - Status & webhook events
    /checkout      - Generate checkout links
    /check         - Check entitlements
  
========================================
`);
    }
    
    const shutdown = async () => {
      console.log('\nShutting down...');
      if (listener) {
        await listener.close();
        console.log('ngrok tunnel closed.');
      }
      server.close(() => {
        console.log('Server stopped.');
        process.exit(0);
      });
    };
    
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  });
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
