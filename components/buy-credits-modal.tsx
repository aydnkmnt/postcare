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
import { Loader2, CreditCard } from "lucide-react"
import { toast } from "sonner"
import { CREDIT_PACKAGES, formatPrice, pricePerLink, type PackageKey } from "@/lib/pricing"

interface BuyCreditsModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function BuyCreditsModal({ open, onOpenChange }: BuyCreditsModalProps) {
    const [loadingPackage, setLoadingPackage] = useState<PackageKey | null>(null)

    async function handlePurchase(packageKey: PackageKey) {
        setLoadingPackage(packageKey)
        try {
            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ package: packageKey }),
            })

            if (!response.ok) {
                const data = await response.json()
                toast.error(data.error || "Failed to start checkout")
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

                <div className="grid gap-4 sm:grid-cols-3 mt-4">
                    {packages.map(([key, pkg]) => {
                        const isPopular = "popular" in pkg && pkg.popular
                        const isLoading = loadingPackage === key

                        return (
                            <div
                                key={key}
                                className={`relative flex flex-col items-center rounded-lg border-2 p-5 transition-colors ${isPopular
                                    ? "border-[#10B981] shadow-sm"
                                    : "border-border"
                                    }`}
                            >
                                {isPopular && (
                                    <Badge className="absolute -top-2.5 bg-[#10B981] hover:bg-[#10B981] text-white text-xs">
                                        Most Popular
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
                                    className={`w-full mt-4 ${isPopular
                                        ? "bg-[#10B981] hover:bg-[#10B981]/90 text-white"
                                        : ""
                                        }`}
                                    variant={isPopular ? "default" : "outline"}
                                    disabled={loadingPackage !== null}
                                    onClick={() => handlePurchase(key)}
                                >
                                    {isLoading ? (
                                        <Loader2 className="size-4 mr-2 animate-spin" />
                                    ) : (
                                        <CreditCard className="size-4 mr-2" />
                                    )}
                                    {isLoading ? "Redirecting..." : "Get Started"}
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
