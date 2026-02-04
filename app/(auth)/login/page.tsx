"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Turnstile } from "@/components/turnstile"

const turnstileEnabled = !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [turnstileToken, setTurnstileToken] = useState<string | null>(
        turnstileEnabled ? null : "dev-bypass"
    )

    const onTurnstileVerify = useCallback((token: string) => {
        setTurnstileToken(token)
    }, [])

    const onTurnstileExpire = useCallback(() => {
        setTurnstileToken(null)
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!turnstileToken) {
            setError("Please complete the security check.")
            return
        }

        setIsLoading(true)

        try {
            // Verify Turnstile token server-side (skip in dev when no site key)
            if (turnstileEnabled) {
                const verifyRes = await fetch("/api/verify-turnstile", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ token: turnstileToken }),
                })

                if (!verifyRes.ok) {
                    setError("Security verification failed. Please try again.")
                    setTurnstileToken(null)
                    return
                }
            }

            // Proceed with login
            const supabase = createClient()

            const { error: authError } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (authError) {
                setError(authError.message)
                return
            }

            // Redirect to dashboard on success
            router.push("/clinic")
            router.refresh()
        } catch {
            setError("An unexpected error occurred. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Card className="shadow-lg">
            <CardHeader className="space-y-1 text-center">
                <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
                <CardDescription>
                    Enter your credentials to access your clinic dashboard
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                    {error && (
                        <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="clinic@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                            minLength={6}
                        />
                    </div>

                    {turnstileEnabled && (
                        <div className="flex justify-center">
                            <Turnstile
                                onVerify={onTurnstileVerify}
                                onExpire={onTurnstileExpire}
                            />
                        </div>
                    )}
                </CardContent>

                <CardFooter className="flex flex-col gap-4 pt-2">
                    <Button
                        type="submit"
                        className="w-full bg-[#2563EB] hover:bg-[#1d4ed8]"
                        disabled={isLoading || (turnstileEnabled && !turnstileToken)}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Signing in...
                            </>
                        ) : (
                            "Sign in"
                        )}
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                        Need an account?{" "}
                        <Link href="/signup" className="text-[#2563EB] hover:underline font-medium">
                            Apply for access
                        </Link>
                    </p>
                </CardFooter>
            </form>
        </Card>
    )
}
