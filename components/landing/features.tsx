import { FileText, Smartphone, Eye, Zap, Lock, MessageCircle } from "lucide-react"

const features = [
  {
    icon: FileText,
    title: "Create Your Own Aftercare Templates",
    description: "Build custom post-care guides for any procedure - Botox, fillers, rhinoplasty, and more. Start from scratch or use our samples.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Patient Pages",
    description: "Beautiful on any device. Patients can read their aftercare instructions anywhere, anytime - no app download needed.",
  },
  {
    icon: Eye,
    title: "View Tracking & Analytics",
    description: "Know exactly when patients open their care guide and which sections they read. Follow up if they haven't viewed instructions.",
  },
  {
    icon: Zap,
    title: "2-Minute Setup",
    description: "Sign up and send your first post-care link in under 2 minutes. Zero technical skills needed.",
  },
  {
    icon: Lock,
    title: "Secure Patient Data",
    description: "Patient data encrypted at rest and in transit. Your aesthetic clinic data stays protected and GDPR compliant.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp, SMS & Email Sharing",
    description: "Share aftercare instructions directly through the channels your patients already use every day.",
  },
]

export function Features() {
  return (
    <section id="features" className="bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Post-Care Features That Save You Time
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything your aesthetic clinic needs to deliver exceptional patient aftercare communication.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border bg-background p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#2563EB]/10">
                <feature.icon className="h-6 w-6 text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
