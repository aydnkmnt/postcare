"use client"

import { useEffect } from "react"
import Script from "next/script"

const GA_ID = "G-DP742VL0LN"
const CONSENT_KEY = "cookie-consent"

export function GoogleAnalytics() {
    useEffect(() => {
        // Initialize gtag with default denied consent
        window.dataLayer = window.dataLayer || []
        function gtag(...args: unknown[]) {
            window.dataLayer.push(args)
        }
        window.gtag = gtag

        // Default to denied - no tracking until consent
        gtag("consent", "default", {
            analytics_storage: "denied",
        })

        // Check if user already gave consent
        const consent = localStorage.getItem(CONSENT_KEY)
        if (consent === "all") {
            gtag("consent", "update", {
                analytics_storage: "granted",
            })
        }

        // Listen for consent changes
        function onConsentUpdate() {
            const newConsent = localStorage.getItem(CONSENT_KEY)
            if (newConsent === "all") {
                gtag("consent", "update", {
                    analytics_storage: "granted",
                })
            }
        }

        window.addEventListener("cookie-consent-update", onConsentUpdate)
        return () => {
            window.removeEventListener("cookie-consent-update", onConsentUpdate)
        }
    }, [])

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_ID}');
                `}
            </Script>
        </>
    )
}

declare global {
    interface Window {
        dataLayer: unknown[]
        gtag: (...args: unknown[]) => void
    }
}
