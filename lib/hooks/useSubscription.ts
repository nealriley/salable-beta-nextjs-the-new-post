import { useState, useEffect, useCallback } from "react"
import { useSession } from "next-auth/react"

interface SubscriptionInfo {
  hasActiveSubscription: boolean
  planId: string | null
  planType: "free" | "unlimited" | null
  subscriptionId: string | null
  status: string | null
  isLoading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export function useSubscription(): SubscriptionInfo {
  const { data: session, status } = useSession()
  const [subscriptionInfo, setSubscriptionInfo] = useState<Omit<SubscriptionInfo, "isLoading" | "error" | "refetch">>({
    hasActiveSubscription: false,
    planId: null,
    planType: null,
    subscriptionId: null,
    status: null,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchSubscription = useCallback(async () => {
    if (!session) {
      setSubscriptionInfo({
        hasActiveSubscription: false,
        planId: null,
        planType: null,
        subscriptionId: null,
        status: null,
      })
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/subscription")
      if (!response.ok) {
        throw new Error("Failed to fetch subscription")
      }
      const data = await response.json()
      setSubscriptionInfo({
        hasActiveSubscription: data.hasActiveSubscription,
        planId: data.planId,
        planType: data.planType,
        subscriptionId: data.subscriptionId,
        status: data.status,
      })
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setIsLoading(false)
    }
  }, [session])

  useEffect(() => {
    if (status === "loading") return
    fetchSubscription()
  }, [status, fetchSubscription])

  return {
    ...subscriptionInfo,
    isLoading: status === "loading" || isLoading,
    error,
    refetch: fetchSubscription,
  }
}
