"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

export default function SignupPage() {
    const router = useRouter()
    const [clinicName, setClinicName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setIsLoading(true)

        try {
            const supabase = createClient()

            // Create the auth user - the database trigger will auto-create the clinic
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        clinic_name: clinicName,
                    }
                }
            })

            if (authError) {
                setError(authError.message)
                return
            }

            if (!authData.user) {
                setError("Failed to create account. Please try again.")
                return
            }

            // Success - clinic is auto-created by database trigger
            router.push("/clinic")
            router.refresh()
        } catch {
            setError("An unexpected error occurred. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Card>
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold">Create your account</CardTitle>
                <CardDescription>
                    Start sending professional aftercare instructions in minutes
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

                    {/* Free Credits Banner */}
                    <div className="bg-[#10B981]/10 border border-[#10B981]/20 rounded-lg p-3 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-[#10B981] flex-shrink-0" />
                        <p className="text-sm text-[#047857]">
                            <span className="font-semibold">50 free credits</span> included with your account!
                        </p>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="clinicName">Clinic Name</Label>
                        <Input
                            id="clinicName"
                            type="text"
                            placeholder="Beauty Aesthetics Clinic"
                            value={clinicName}
                            onChange={(e) => setClinicName(e.target.value)}
                            required
                            disabled={isLoading}
                            minLength={2}
                            maxLength={100}
                        />
                    </div>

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
                            placeholder="Create a strong password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            disabled={isLoading}
                            minLength={6}
                        />
                        <p className="text-xs text-muted-foreground">
                            Must be at least 6 characters long
                        </p>
                    </div>
                </CardContent>

                <CardFooter className="flex flex-col gap-4">
                    <Button
                        type="submit"
                        className="w-full bg-[#10B981] hover:bg-[#059669]"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Creating account...
                            </>
                        ) : (
                            "Create free account"
                        )}
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                        Already have an account?{" "}
                        <Link href="/login" className="text-[#2563EB] hover:underline font-medium">
                            Sign in
                        </Link>
                    </p>

                    <p className="text-xs text-muted-foreground text-center">
                        By creating an account, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </CardFooter>
            </form>
        </Card>
    )
}
