import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

export function CTA() {
  return (
    <section className="bg-[#2563EB] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Start Sending Post-Care Instructions Today
        </h2>
        <p className="mt-4 text-lg text-white/80">
          First 50 aftercare links free. No credit card required. Set up in under 2 minutes.
        </p>
        <div className="mt-8">
          <Button
            size="lg"
            className="bg-[#10B981] text-white hover:bg-[#059669] px-10 py-6 text-lg font-semibold shadow-lg"
            asChild
          >
            <Link href="/signup">Create Free Account</Link>
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/80">
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4" />
            <span>{"500+ aesthetic clinics trust Postcare"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4" />
            <span>Cancel anytime, no questions asked</span>
          </div>
        </div>
      </div>
    </section>
  )
}
