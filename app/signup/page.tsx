"use client"

import React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Building2, Shield, Sparkles, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const patientOptions = [
  { value: "under-50", label: "Under 50" },
  { value: "50-100", label: "50 - 100" },
  { value: "100-200", label: "100 - 200" },
  { value: "200+", label: "200+" },
]

const packageOptions = [
  { value: "starter", label: "50 links", price: "$49", monthly: "/mo" },
  { value: "professional", label: "100 links", price: "$79", monthly: "/mo", popular: true },
  { value: "clinic", label: "200 links", price: "$129", monthly: "/mo" },
]

export default function SignupPage() {
  const [formData, setFormData] = useState({
    clinicName: "",
    yourName: "",
    email: "",
    phone: "",
    website: "",
    social: "",
    patientsPerMonth: "",
    package: "",
    authorized: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsSubmitted(true)
      } else {
        alert('Failed to submit application. Please try again.')
      }
    } catch {
      alert('An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid =
    formData.clinicName &&
    formData.yourName &&
    formData.email &&
    formData.phone &&
    formData.website &&
    formData.patientsPerMonth &&
    formData.package &&
    formData.authorized

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-muted/30">
        {/* Header */}
        <header className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]">
                  <Heart className="h-4 w-4 text-white" />
                </div>
                <span className="text-lg font-bold text-foreground">Postcare</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-12">
          <Card className="w-full max-w-md text-center">
            <CardContent className="pt-8 pb-8">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981]/10">
                <Check className="h-8 w-8 text-[#10B981]" />
              </div>
              <h1 className="mb-2 text-2xl font-bold text-foreground">Application Received!</h1>
              <p className="mb-6 text-muted-foreground">
                Thank you for your interest in Postcare. Our team will review your application and contact you within 24-48 hours.
              </p>
              <div className="rounded-lg border border-border bg-muted/50 p-4 text-left text-sm">
                <p className="font-medium text-foreground">What happens next?</p>
                <ul className="mt-2 space-y-1 text-muted-foreground">
                  <li>1. We verify your clinic details</li>
                  <li>2. You receive account credentials via email</li>
                  <li>3. Quick onboarding call (optional)</li>
                  <li>4. Start sending post-care instructions!</li>
                </ul>
              </div>
              <Link href="/" className="mt-6 inline-block">
                <Button variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]">
                <Heart className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground">Postcare</span>
            </Link>
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-1 inline-block h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get Started with Postcare
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Complete the form below and our team will set up your clinic account within 24 hours.
          </p>
        </div>

        {/* Trust Badges */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-[#2563EB]" />
            <span>HIPAA Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-[#2563EB]" />
            <span>500+ Clinics Trust Us</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#2563EB]" />
            <span>Setup in 24 Hours</span>
          </div>
        </div>

        {/* Form Card */}
        <Card>
          <CardHeader>
            <CardTitle>Clinic Registration</CardTitle>
            <CardDescription>
              Fields marked with * are required
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Clinic Info Section */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                  Clinic Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="clinicName">
                      Clinic Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="clinicName"
                      placeholder="Beverly Hills Aesthetics"
                      value={formData.clinicName}
                      onChange={(e) => setFormData({ ...formData, clinicName: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="yourName">
                      Your Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="yourName"
                      placeholder="Dr. Sarah Johnson"
                      value={formData.yourName}
                      onChange={(e) => setFormData({ ...formData, yourName: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email">
                      Email <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="contact@yourclinic.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Business email only. No Gmail/Yahoo please.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">
                      Phone / WhatsApp <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Include country code: +1, +44, +90, etc.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="website">
                      Clinic Website <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="website"
                      type="url"
                      placeholder="https://yourclinic.com"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="social">
                      Instagram or Facebook
                    </Label>
                    <Input
                      id="social"
                      placeholder="@yourclinic or profile link"
                      value={formData.social}
                      onChange={(e) => setFormData({ ...formData, social: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-border" />

              {/* Patients Per Month */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                  Clinic Size
                </h3>

                <div className="space-y-2">
                  <Label>
                    How many patients per month? <span className="text-destructive">*</span>
                  </Label>
                  <RadioGroup
                    value={formData.patientsPerMonth}
                    onValueChange={(value) => setFormData({ ...formData, patientsPerMonth: value })}
                    className="grid grid-cols-2 gap-3 sm:grid-cols-4"
                  >
                    {patientOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`flex cursor-pointer items-center justify-center rounded-lg border-2 p-3 text-sm font-medium transition-colors ${formData.patientsPerMonth === option.value
                            ? "border-[#2563EB] bg-[#2563EB]/5 text-[#2563EB]"
                            : "border-border hover:border-muted-foreground/50"
                          }`}
                      >
                        <RadioGroupItem value={option.value} className="sr-only" />
                        {option.label}
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-border" />

              {/* Package Selection */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                  Select Your Plan
                </h3>

                <div className="space-y-2">
                  <Label>
                    Which package? <span className="text-destructive">*</span>
                  </Label>
                  <RadioGroup
                    value={formData.package}
                    onValueChange={(value) => setFormData({ ...formData, package: value })}
                    className="grid gap-3 sm:grid-cols-3"
                  >
                    {packageOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`relative flex cursor-pointer flex-col rounded-lg border-2 p-4 transition-colors ${formData.package === option.value
                            ? "border-[#2563EB] bg-[#2563EB]/5"
                            : "border-border hover:border-muted-foreground/50"
                          }`}
                      >
                        <RadioGroupItem value={option.value} className="sr-only" />
                        {option.popular && (
                          <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-[#10B981] px-2 py-0.5 text-xs font-medium text-white">
                            Most Popular
                          </span>
                        )}
                        <span className="text-2xl font-bold text-foreground">
                          {option.price}
                          <span className="text-sm font-normal text-muted-foreground">{option.monthly}</span>
                        </span>
                        <span className="mt-1 text-sm text-muted-foreground">{option.label}</span>
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-border" />

              {/* Authorization */}
              <div className="flex items-start gap-3">
                <Checkbox
                  id="authorized"
                  checked={formData.authorized}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, authorized: checked as boolean })
                  }
                  className="mt-0.5"
                />
                <div className="space-y-1">
                  <Label htmlFor="authorized" className="cursor-pointer">
                    I am authorized to register this clinic <span className="text-destructive">*</span>
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    By checking this box, you confirm you have the authority to create an account on behalf of this clinic.
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-[#10B981] text-white hover:bg-[#059669]"
                disabled={!isFormValid || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                By submitting, you agree to our{" "}
                <Link href="/terms" className="text-[#2563EB] hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-[#2563EB] hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </CardContent>
        </Card>

        {/* Help Text */}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Have questions? Contact us at{" "}
          <a href="mailto:hello@postcare.link" className="text-[#2563EB] hover:underline">
            hello@postcare.link
          </a>
        </p>
      </main>
    </div>
  )
}
