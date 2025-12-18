import type { NextApiRequest, NextApiResponse } from "next"
import { getServerSession } from "next-auth/next"
import { authOptions } from "./auth/[...nextauth]"
import { getCheckoutLink } from "@/lib/salable"

interface CheckoutResponse {
  url: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<CheckoutResponse | { error: string }>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const session = await getServerSession(req, res, authOptions)

  if (!session?.user?.id) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  const { plan } = req.body

  let planId: string | undefined

  if (plan === "free") {
    planId = process.env.SALABLE_FREE_PLAN_ID
  } else if (plan === "unlimited") {
    planId = process.env.SALABLE_UNLIMITED_PLAN_ID
  }

  if (!planId) {
    return res.status(400).json({ error: "Invalid plan" })
  }

  // Use GitHub user ID for both grantee and owner
  // In a real app, you might use org ID for owner and user ID for grantee
  const granteeId = `github_${session.user.id}`
  const owner = `github_${session.user.id}`

  const checkoutUrl = await getCheckoutLink(planId, granteeId, owner)

  if (!checkoutUrl) {
    return res.status(500).json({ error: "Failed to create checkout link" })
  }

  return res.status(200).json({ url: checkoutUrl })
}
