"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const CONSENT_KEY = "cookie-consent"

export function CookieConsent() {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const consent = localStorage.getItem(CONSENT_KEY)
        if (!consent) {
            setVisible(true)
        }
    }, [])

    function handleAccept() {
        localStorage.setItem(CONSENT_KEY, "all")
        window.dispatchEvent(new Event("cookie-consent-update"))
        setVisible(false)
    }

    function handleEssentialOnly() {
        localStorage.setItem(CONSENT_KEY, "essential")
        window.dispatchEvent(new Event("cookie-consent-update"))
        setVisible(false)
    }

    if (!visible) return null

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background shadow-lg">
            <div className="mx-auto max-w-5xl px-4 py-4 flex flex-col sm:flex-row items-center gap-4">
                <p className="text-sm text-muted-foreground text-center sm:text-left flex-1">
                    We use cookies to analyze site usage and improve your experience.
                    See our{" "}
                    <Link href="/privacy" className="underline hover:text-foreground">
                        Privacy Policy
                    </Link>{" "}
                    for details.
                </p>
                <div className="flex items-center gap-3 shrink-0">
                    <Button variant="outline" size="sm" onClick={handleEssentialOnly}>
                        Essential Only
                    </Button>
                    <Button size="sm" onClick={handleAccept}>
                        Accept All
                    </Button>
                </div>
            </div>
        </div>
    )
}
