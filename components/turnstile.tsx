"use client"

import { useEffect, useRef, useCallback } from "react"

interface TurnstileProps {
    onVerify: (token: string) => void
    onExpire?: () => void
    onError?: () => void
}

declare global {
    interface Window {
        turnstile?: {
            render: (container: HTMLElement, options: Record<string, unknown>) => string
            reset: (widgetId: string) => void
            remove: (widgetId: string) => void
        }
        onTurnstileLoad?: () => void
    }
}

export function Turnstile({ onVerify, onExpire, onError }: TurnstileProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const widgetIdRef = useRef<string | null>(null)

    const renderWidget = useCallback(() => {
        if (!containerRef.current || !window.turnstile || widgetIdRef.current) return

        widgetIdRef.current = window.turnstile.render(containerRef.current, {
            sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
            callback: onVerify,
            "expired-callback": onExpire,
            "error-callback": onError,
            theme: "light",
        })
    }, [onVerify, onExpire, onError])

    useEffect(() => {
        // If turnstile is already loaded, render immediately
        if (window.turnstile) {
            renderWidget()
            return
        }

        // Load the script if not present
        if (!document.getElementById("turnstile-script")) {
            window.onTurnstileLoad = renderWidget
            const script = document.createElement("script")
            script.id = "turnstile-script"
            script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoad"
            script.async = true
            document.head.appendChild(script)
        } else {
            // Script exists but hasn't loaded yet
            window.onTurnstileLoad = renderWidget
        }

        return () => {
            if (widgetIdRef.current && window.turnstile) {
                window.turnstile.remove(widgetIdRef.current)
                widgetIdRef.current = null
            }
        }
    }, [renderWidget])

    return <div ref={containerRef} />
}
