import type { NextApiRequest, NextApiResponse } from "next"
import { getServerSession } from "next-auth/next"
import { authOptions } from "./auth/[...nextauth]"
import { checkEntitlements } from "@/lib/salable"

interface EntitlementsResponse {
  entitlements: string[]
  hasUnlimitedReading: boolean
  hasReadArticles: boolean
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<EntitlementsResponse | { error: string }>
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const session = await getServerSession(req, res, authOptions)

  if (!session?.user?.id) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  // Use GitHub user ID as the granteeId
  const granteeId = `github_${session.user.id}`

  const { entitlements, hasEntitlement } = await checkEntitlements(granteeId)

  return res.status(200).json({
    entitlements,
    hasUnlimitedReading: hasEntitlement("unlimited_reading"),
    hasReadArticles: hasEntitlement("read_articles"),
  })
}
