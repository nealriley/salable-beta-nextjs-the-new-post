import { Badge } from "@/components/ui/badge"

interface SubscriptionBadgeProps {
  planType: "free" | "unlimited" | null
  showStatus?: boolean
  status?: string | null
}

export function SubscriptionBadge({ planType, showStatus, status }: SubscriptionBadgeProps) {
  const planName = planType === "unlimited" ? "Unlimited" : planType === "free" ? "Free" : "No Plan"
  const isUnlimited = planType === "unlimited"

  return (
    <div className="flex items-center gap-2">
      <Badge variant={isUnlimited ? "default" : "secondary"}>
        {planName}
      </Badge>
      {showStatus && status && (
        <Badge variant="outline" className="capitalize text-xs">
          {status}
        </Badge>
      )}
    </div>
  )
}
