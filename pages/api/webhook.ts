import type { NextApiRequest, NextApiResponse } from "next"

// Webhook event types from Salable
interface WebhookEvent {
  event: string
  data: Record<string, unknown>
  timestamp: string
}

// In-memory store for webhook events (for demo purposes)
// In production, you'd process these events and update your database
const webhookEvents: WebhookEvent[] = []

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "GET") {
    // Return recent events (for debugging/demo)
    return res.status(200).json({ events: webhookEvents.slice(-20) })
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const event = req.body as WebhookEvent

    // Log the event
    console.log("Received webhook event:", event.event)

    // Store event (for demo purposes)
    webhookEvents.push({
      event: event.event,
      data: event.data,
      timestamp: new Date().toISOString(),
    })

    // Keep only last 100 events
    if (webhookEvents.length > 100) {
      webhookEvents.shift()
    }

    // Handle different event types
    switch (event.event) {
      case "subscription_created":
        console.log("New subscription created:", event.data)
        // In production: Update user's subscription status in your database
        // Grant access to features, send welcome email, etc.
        break

      case "subscription_updated":
        console.log("Subscription updated:", event.data)
        // In production: Update user's subscription status
        // Handle plan changes, seat changes, etc.
        break

      case "subscription_cancelled":
        console.log("Subscription cancelled:", event.data)
        // In production: Update user's subscription status
        // Revoke access, send offboarding email, etc.
        break

      case "usage_recorded":
        console.log("Usage recorded:", event.data)
        // In production: Update usage display, check limits, etc.
        break

      case "receipt_created":
        console.log("Receipt created:", event.data)
        // In production: Send receipt to customer, update billing records
        break

      default:
        console.log("Unknown event type:", event.event)
    }

    // Acknowledge receipt
    return res.status(200).json({ received: true })
  } catch (error) {
    console.error("Webhook error:", error)
    return res.status(500).json({ error: "Webhook processing failed" })
  }
}
