const SALABLE_API_URL = "https://beta.salable.app"

interface EntitlementCheck {
  entitlements: string[]
  hasEntitlement: (name: string) => boolean
}

interface CheckoutLinkResponse {
  url: string
}

interface SubscriptionPlan {
  id: string
  planId: string
  status: string
  plan?: {
    id: string
    name: string
  }
}

interface Subscription {
  id: string
  status: string
  ownerId: string
  subscriptionPlans?: {
    data: SubscriptionPlan[]
  }
}

export async function checkEntitlements(granteeId: string): Promise<EntitlementCheck> {
  try {
    const response = await fetch(
      `${SALABLE_API_URL}/api/entitlements/check?granteeId=${encodeURIComponent(granteeId)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.SALABLE_API_KEY}`,
        },
      }
    )

    if (!response.ok) {
      console.error("Entitlements check failed:", response.status)
      return {
        entitlements: [],
        hasEntitlement: () => false,
      }
    }

    const data = await response.json()
    const entitlements: string[] = data.data?.entitlements || []

    return {
      entitlements,
      hasEntitlement: (name: string) => entitlements.includes(name),
    }
  } catch (error) {
    console.error("Error checking entitlements:", error)
    return {
      entitlements: [],
      hasEntitlement: () => false,
    }
  }
}

export async function getCheckoutLink(
  planId: string,
  granteeId: string,
  owner: string
): Promise<string | null> {
  try {
    const successUrl = `${process.env.NEXTAUTH_URL}/success`
    const cancelUrl = `${process.env.NEXTAUTH_URL}/pricing`

    // Step 1: Create a cart
    const cartResponse = await fetch(`${SALABLE_API_URL}/api/carts`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.SALABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        owner,
        interval: "month",
        intervalCount: 1,
        currency: "USD",
      }),
    })

    if (!cartResponse.ok) {
      console.error("Cart creation failed:", cartResponse.status, await cartResponse.text())
      return null
    }

    const cartData = await cartResponse.json()
    const cartId = cartData.data?.id

    if (!cartId) {
      console.error("No cart ID returned")
      return null
    }

    // Step 2: Add plan to cart
    const cartItemResponse = await fetch(`${SALABLE_API_URL}/api/cart-items`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.SALABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        planId,
        cartId,
        grantee: granteeId,
        interval: "month",
        intervalCount: 1,
      }),
    })

    if (!cartItemResponse.ok) {
      console.error("Cart item creation failed:", cartItemResponse.status, await cartItemResponse.text())
      return null
    }

    // Step 3: Generate checkout link
    const checkoutResponse = await fetch(
      `${SALABLE_API_URL}/api/carts/${cartId}/checkout`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.SALABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          successUrl,
          cancelUrl,
        }),
      }
    )

    if (!checkoutResponse.ok) {
      console.error("Checkout link generation failed:", checkoutResponse.status, await checkoutResponse.text())
      return null
    }

    const checkoutData = await checkoutResponse.json()
    return checkoutData.data?.url || null
  } catch (error) {
    console.error("Error getting checkout link:", error)
    return null
  }
}

export async function getSubscriptionsForOwner(owner: string): Promise<Subscription[]> {
  try {
    // Query by owner and expand subscriptionPlans to get planId
    const response = await fetch(
      `${SALABLE_API_URL}/api/subscriptions?owner=${encodeURIComponent(owner)}&expand=subscriptionPlans`,
      {
        headers: {
          Authorization: `Bearer ${process.env.SALABLE_API_KEY}`,
        },
      }
    )

    if (!response.ok) {
      console.error("Get subscriptions failed:", response.status)
      return []
    }

    const data = await response.json()
    return data.data || []
  } catch (error) {
    console.error("Error getting subscriptions:", error)
    return []
  }
}

// Helper to get the plan ID from a subscription
export function getPlanIdFromSubscription(subscription: Subscription): string | null {
  const plans = subscription.subscriptionPlans?.data
  if (plans && plans.length > 0) {
    return plans[0].planId
  }
  return null
}

export async function cancelSubscription(subscriptionId: string): Promise<boolean> {
  try {
    const response = await fetch(
      `${SALABLE_API_URL}/api/subscriptions/${subscriptionId}/cancel`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${process.env.SALABLE_API_KEY}`,
        },
      }
    )

    return response.ok
  } catch (error) {
    console.error("Error canceling subscription:", error)
    return false
  }
}
