import type { NextApiRequest, NextApiResponse } from "next"
import { getServerSession } from "next-auth/next"
import { authOptions } from "./auth/[...nextauth]"
import { getSubscriptionsForOwner, getPlanIdFromSubscription } from "@/lib/salable"

interface SubscriptionInfo {
  hasActiveSubscription: boolean
  planId: string | null
  planType: "free" | "unlimited" | null
  subscriptionId: string | null
  status: string | null
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SubscriptionInfo | { error: string }>
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const session = await getServerSession(req, res, authOptions)

  if (!session?.user?.id) {
    return res.status(200).json({
      hasActiveSubscription: false,
      planId: null,
      planType: null,
      subscriptionId: null,
      status: null,
    })
  }

  const owner = `github_${session.user.id}`
  const subscriptions = await getSubscriptionsForOwner(owner)

  // Find active subscription
  const activeSubscription = subscriptions.find(
    (sub) => sub.status === "active" || sub.status === "trialing"
  )

  if (!activeSubscription) {
    // User is logged in but has no paid subscription = Free tier
    return res.status(200).json({
      hasActiveSubscription: false,
      planId: null,
      planType: "free",
      subscriptionId: null,
      status: null,
    })
  }

  // Get planId from the subscriptionPlans (nested data)
  const planId = getPlanIdFromSubscription(activeSubscription)

  // Determine plan type based on plan ID
  const isUnlimited = planId === process.env.SALABLE_UNLIMITED_PLAN_ID

  return res.status(200).json({
    hasActiveSubscription: true,
    planId,
    planType: isUnlimited ? "unlimited" : "free",
    subscriptionId: activeSubscription.id,
    status: activeSubscription.status,
  })
}
