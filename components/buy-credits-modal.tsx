"use client"

import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Loader2, CreditCard, AlertTriangle } from "lucide-react"
import { toast } from "sonner"
import { CREDIT_PACKAGES, formatPrice, pricePerLink, type PackageKey } from "@/lib/pricing"

const CREDIT_LIMIT = 400

interface BuyCreditsModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    currentCredits?: number
}

export function BuyCreditsModal({ open, onOpenChange, currentCredits = 0 }: BuyCreditsModalProps) {
    const [loadingPackage, setLoadingPackage] = useState<PackageKey | null>(null)

    const remaining = CREDIT_LIMIT - currentCredits
    const atLimit = currentCredits >= CREDIT_LIMIT

    async function handlePurchase(packageKey: PackageKey) {
        const pkg = CREDIT_PACKAGES[packageKey]

        if (currentCredits + pkg.credits > CREDIT_LIMIT) {
            toast.error(
                `You have ${currentCredits} credits. Buying ${pkg.credits} more would exceed the ${CREDIT_LIMIT} credit limit. You can add up to ${remaining} more credits.`
            )
            return
        }

        setLoadingPackage(packageKey)
        try {
            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ package: packageKey }),
            })

            if (!response.ok) {
                const data = await response.json()
                if (data.message) {
                    toast.error(data.message)
                } else {
                    toast.error(data.error || "Failed to start checkout")
                }
                return
            }

            const { url } = await response.json()
            if (url) {
                window.location.href = url
            } else {
                toast.error("Failed to create checkout session")
            }
        } catch (error) {
            console.error("Checkout error:", error)
            toast.error("Something went wrong. Please try again.")
        } finally {
            setLoadingPackage(null)
        }
    }

    const packages = Object.entries(CREDIT_PACKAGES) as [PackageKey, typeof CREDIT_PACKAGES[PackageKey]][]

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[640px]">
                <DialogHeader>
                    <DialogTitle className="text-xl">Buy More Credits</DialogTitle>
                    <DialogDescription>
                        Choose a credit package. One-time purchase, no subscription.
                    </DialogDescription>
                </DialogHeader>

                {/* Credit status banner */}
                {currentCredits > 0 && (
                    <div className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm ${atLimit
                        ? "bg-destructive/10 text-destructive"
                        : remaining <= 50
                            ? "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                            : "bg-muted text-muted-foreground"
                        }`}>
                        {atLimit ? (
                            <>
                                <AlertTriangle className="size-4 shrink-0" />
                                <span>You have reached the maximum of {CREDIT_LIMIT} credits. Use your existing credits before purchasing more.</span>
                            </>
                        ) : (
                            <span>You have <strong>{currentCredits}</strong> credits. You can add up to <strong>{remaining}</strong> more (limit: {CREDIT_LIMIT}).</span>
                        )}
                    </div>
                )}

                <div className="grid gap-4 sm:grid-cols-3 mt-4">
                    {packages.map(([key, pkg]) => {
                        const isPopular = "popular" in pkg && pkg.popular
                        const isLoading = loadingPackage === key
                        const exceedsLimit = currentCredits + pkg.credits > CREDIT_LIMIT
                        const isDisabled = exceedsLimit || loadingPackage !== null

                        return (
                            <div
                                key={key}
                                className={`relative flex flex-col items-center rounded-lg border-2 p-5 transition-colors ${exceedsLimit
                                    ? "border-border opacity-50"
                                    : isPopular
                                        ? "border-[#10B981] shadow-sm"
                                        : "border-border"
                                    }`}
                            >
                                {isPopular && !exceedsLimit && (
                                    <Badge className="absolute -top-2.5 bg-[#10B981] hover:bg-[#10B981] text-white text-xs">
                                        Most Popular
                                    </Badge>
                                )}

                                {exceedsLimit && (
                                    <Badge variant="secondary" className="absolute -top-2.5 text-xs">
                                        Exceeds Limit
                                    </Badge>
                                )}

                                <h3 className="font-semibold text-foreground mt-1">
                                    {pkg.name}
                                </h3>

                                <div className="mt-3 text-center">
                                    <span className="text-3xl font-bold text-foreground">
                                        {pkg.credits}
                                    </span>
                                    <span className="text-sm text-muted-foreground ml-1">Links</span>
                                </div>

                                <p className="text-2xl font-bold text-foreground mt-1">
                                    {formatPrice(pkg.priceInCents)}
                                </p>

                                <p className="text-xs text-muted-foreground mt-1">
                                    {pkg.description}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {pricePerLink(pkg.priceInCents, pkg.credits)}/link
                                </p>

                                <Button
                                    className={`w-full mt-4 ${!exceedsLimit && isPopular
                                        ? "bg-[#10B981] hover:bg-[#10B981]/90 text-white"
                                        : ""
                                        }`}
                                    variant={!exceedsLimit && isPopular ? "default" : "outline"}
                                    disabled={isDisabled}
                                    onClick={() => handlePurchase(key)}
                                >
                                    {isLoading ? (
                                        <Loader2 className="size-4 mr-2 animate-spin" />
                                    ) : (
                                        <CreditCard className="size-4 mr-2" />
                                    )}
                                    {isLoading ? "Redirecting..." : exceedsLimit ? "Unavailable" : "Get Started"}
                                </Button>
                            </div>
                        )
                    })}
                </div>

                <p className="text-xs text-center text-muted-foreground mt-2">
                    Secure payment via Stripe. No monthly fees, no expiration.
                </p>
            </DialogContent>
        </Dialog>
    )
}
