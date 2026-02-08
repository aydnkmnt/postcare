import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const plans = [
  {
    name: "Starter",
    links: 50,
    price: 29,
    pricePerLink: "0.58",
    description: "Perfect to try it out",
    popular: false,
  },
  {
    name: "Professional",
    links: 150,
    price: 59,
    pricePerLink: "0.39",
    description: "Most popular choice",
    popular: true,
  },
  {
    name: "Clinic",
    links: 400,
    price: 99,
    pricePerLink: "0.25",
    description: "For high-volume clinics",
    popular: false,
  },
]

const allFeatures = [
  "Create unlimited templates",
  "View tracking & analytics",
  "WhatsApp/SMS/Email sharing",
  "Custom clinic branding",
  "Priority support",
  "Sample templates included",
]

export function Pricing() {
  return (
    <section id="pricing" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Buy aftercare link credits, use anytime. No monthly fees, no expiration.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-2xl border bg-background p-8 transition-shadow hover:shadow-lg",
                plan.popular
                  ? "border-[#10B981] shadow-lg scale-105 lg:scale-110"
                  : "border-border"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-[#10B981] px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-foreground">
                  {plan.name}
                </h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.links}
                  </span>
                  <span className="ml-2 text-lg text-muted-foreground">
                    Links
                  </span>
                </div>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-foreground">
                    ${plan.price}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {plan.description}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  ${plan.pricePerLink}/link
                </p>
              </div>
              <Button
                className={cn(
                  "mt-8 w-full py-6",
                  plan.popular
                    ? "bg-[#10B981] text-white hover:bg-[#059669]"
                    : "bg-transparent"
                )}
                variant={plan.popular ? "default" : "outline"}
                size="lg"
                asChild
              >
                <Link href="/signup">Get Started</Link>
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 mx-auto max-w-2xl">
          <p className="text-center text-sm font-medium text-foreground mb-4">
            All plans include:
          </p>
          <div className="grid grid-cols-2 gap-3">
            {allFeatures.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-[#10B981] shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            Secure payment via Stripe. Need more? Contact us for enterprise pricing.
          </p>
        </div>
      </div>
    </section>
  )
}
