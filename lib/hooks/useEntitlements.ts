import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"

interface Entitlements {
  entitlements: string[]
  hasUnlimitedReading: boolean
  hasReadArticles: boolean
  isLoading: boolean
  error: string | null
}

export function useEntitlements(): Entitlements {
  const { data: session, status } = useSession()
  const [entitlements, setEntitlements] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      setIsLoading(false)
      return
    }

    const fetchEntitlements = async () => {
      try {
        const response = await fetch("/api/entitlements")
        if (!response.ok) {
          throw new Error("Failed to fetch entitlements")
        }
        const data = await response.json()
        setEntitlements(data.entitlements)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
      } finally {
        setIsLoading(false)
      }
    }

    fetchEntitlements()
  }, [session, status])

  return {
    entitlements,
    hasUnlimitedReading: entitlements.includes("unlimited_reading"),
    hasReadArticles: entitlements.includes("read_articles"),
    isLoading: status === "loading" || isLoading,
    error,
  }
}
