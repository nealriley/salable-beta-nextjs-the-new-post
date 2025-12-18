import type { NextApiRequest, NextApiResponse } from "next"
import { getServerSession } from "next-auth/next"
import { authOptions } from "./auth/[...nextauth]"
import { getSubscriptionsForOwner } from "@/lib/salable"

const SALABLE_API_URL = "https://beta.salable.app"

interface CancelResponse {
  success: boolean
  message: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<CancelResponse | { error: string }>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const session = await getServerSession(req, res, authOptions)

  if (!session?.user?.id) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  const { subscriptionId } = req.body

  if (!subscriptionId) {
    return res.status(400).json({ error: "Subscription ID is required" })
  }

  // Verify this subscription belongs to the current user
  const owner = `github_${session.user.id}`
  const subscriptions = await getSubscriptionsForOwner(owner)

  const subscription = subscriptions.find((sub) => sub.id === subscriptionId)

  if (!subscription) {
    return res.status(403).json({ error: "Subscription not found or access denied" })
  }

  if (subscription.status !== "active" && subscription.status !== "trialing") {
    return res.status(400).json({ error: "Subscription is not active" })
  }

  try {
    // Cancel the subscription via Salable API
    const response = await fetch(
      `${SALABLE_API_URL}/api/subscriptions/${subscriptionId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${process.env.SALABLE_API_KEY}`,
        },
      }
    )

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Cancel subscription failed:", response.status, errorText)
      return res.status(500).json({ error: "Failed to cancel subscription" })
    }

    return res.status(200).json({
      success: true,
      message: "Subscription cancelled successfully",
    })
  } catch (error) {
    console.error("Error cancelling subscription:", error)
    return res.status(500).json({ error: "Internal server error" })
  }
}
