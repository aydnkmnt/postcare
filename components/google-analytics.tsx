"use client"

import { useEffect } from "react"

const GA_ID = "G-DP742VL0LN"
const CONSENT_KEY = "cookie-consent"

function loadGA() {
    // Prevent loading twice
    if (document.getElementById("ga-script")) return

    const script = document.createElement("script")
    script.id = "ga-script"
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    script.async = true
    document.head.appendChild(script)

    const inline = document.createElement("script")
    inline.id = "ga-inline"
    inline.textContent = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA_ID}');
    `
    document.head.appendChild(inline)
}

export function GoogleAnalytics() {
    useEffect(() => {
        // Load GA if consent already given
        if (localStorage.getItem(CONSENT_KEY) === "all") {
            loadGA()
        }

        // Listen for consent changes
        function onConsentUpdate() {
            const consent = localStorage.getItem(CONSENT_KEY)
            if (consent === "all") {
                loadGA()
            }
        }

        window.addEventListener("cookie-consent-update", onConsentUpdate)
        return () => {
            window.removeEventListener("cookie-consent-update", onConsentUpdate)
        }
    }, [])

    return null
}
