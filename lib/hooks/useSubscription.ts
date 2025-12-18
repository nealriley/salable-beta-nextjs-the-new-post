import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"

interface SubscriptionInfo {
  hasActiveSubscription: boolean
  planId: string | null
  planType: "free" | "unlimited" | null
  subscriptionId: string | null
  status: string | null
  isLoading: boolean
  error: string | null
}

export function useSubscription(): SubscriptionInfo {
  const { data: session, status } = useSession()
  const [subscriptionInfo, setSubscriptionInfo] = useState<Omit<SubscriptionInfo, "isLoading" | "error">>({
    hasActiveSubscription: false,
    planId: null,
    planType: null,
    subscriptionId: null,
    status: null,
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      setIsLoading(false)
      setSubscriptionInfo({
        hasActiveSubscription: false,
        planId: null,
        planType: null,
        subscriptionId: null,
        status: null,
      })
      return
    }

    const fetchSubscription = async () => {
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
    }

    fetchSubscription()
  }, [session, status])

  return {
    ...subscriptionInfo,
    isLoading: status === "loading" || isLoading,
    error,
  }
}
