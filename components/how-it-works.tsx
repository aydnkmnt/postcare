import { ChevronDown, User, MessageCircle, Timer, Copy, Check, Send } from "lucide-react"

const steps = [
  {
    number: "1",
    title: "Choose Template",
    description: "Pick from ready-made templates or customize your own",
    mockup: (
      <div className="rounded-lg border border-border bg-background p-4 shadow-sm">
        <label className="text-xs font-medium text-muted-foreground">Procedure Type</label>
        <div className="mt-2 flex items-center justify-between rounded-lg border border-[#2563EB] bg-[#2563EB]/5 px-4 py-3">
          <span className="text-sm font-medium text-foreground">Botox - Full Face</span>
          <ChevronDown className="h-4 w-4 text-[#2563EB]" />
        </div>
        <div className="mt-2 space-y-1 border border-border rounded-lg overflow-hidden">
          <div className="px-3 py-2.5 text-xs text-foreground bg-secondary flex items-center justify-between">
            Dermal Filler - Lips
            <span className="text-[10px] text-muted-foreground">12 steps</span>
          </div>
          <div className="px-3 py-2.5 text-xs text-foreground hover:bg-secondary flex items-center justify-between">
            Rhinoplasty Recovery
            <span className="text-[10px] text-muted-foreground">18 steps</span>
          </div>
          <div className="px-3 py-2.5 text-xs text-foreground hover:bg-secondary flex items-center justify-between">
            Chemical Peel Aftercare
            <span className="text-[10px] text-muted-foreground">8 steps</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: "2",
    title: "Generate Link",
    description: "Enter patient name, click generate. Link ready in 2 seconds.",
    mockup: (
      <div className="rounded-lg border border-border bg-background p-4 shadow-sm">
        <label className="text-xs font-medium text-muted-foreground">Patient Name</label>
        <div className="mt-2 flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-3">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-foreground">Sarah Mitchell</span>
        </div>
        <button type="button" className="mt-4 w-full rounded-lg bg-[#2563EB] py-3 text-sm font-medium text-white flex items-center justify-center gap-2">
          <Send className="h-4 w-4" />
          Generate Link
        </button>
        <div className="mt-3 rounded-lg bg-[#10B981]/10 p-3 border border-[#10B981]/20">
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-muted-foreground">Generated Link:</p>
            <button type="button" className="flex items-center gap-1 text-[10px] text-[#10B981]">
              <Copy className="h-3 w-3" /> Copy
            </button>
          </div>
          <p className="mt-1 text-xs font-medium text-[#10B981] break-all">
            postcare.link/c/sarah-m7x2k
          </p>
        </div>
      </div>
    ),
  },
  {
    number: "3",
    title: "Share via WhatsApp",
    description: "One tap to share via WhatsApp, SMS, or email. Done.",
    mockup: (
      <div className="rounded-lg border border-border bg-background p-4 shadow-sm">
        <div className="rounded-lg bg-[#25D366]/10 p-4 border border-[#25D366]/20">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-[#25D366]" />
            <span className="text-sm font-medium text-foreground">WhatsApp Preview</span>
          </div>
          <div className="mt-3 rounded-lg bg-background p-3 border border-border">
            <p className="text-xs text-foreground">
              Hi Sarah! Here are your post-treatment care instructions:
            </p>
            <p className="mt-2 text-xs font-medium text-[#2563EB]">
              postcare.link/c/sarah-m7x2k
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Please read carefully and reach out if you have questions.
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] py-3 text-sm font-medium text-white">
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </button>
          <button type="button" className="flex items-center justify-center gap-2 rounded-lg border border-border py-3 text-sm font-medium text-foreground">
            <Check className="h-4 w-4" />
            SMS
          </button>
        </div>
      </div>
    ),
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Patient Care in 3 Simple Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No training needed. If you can use WhatsApp, you can use Postcare.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-xl font-bold text-white">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="mb-6 text-muted-foreground">{step.description}</p>
              <div className="w-full max-w-xs">
                {step.mockup}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-lg font-medium text-foreground">
          <Timer className="h-5 w-5 text-[#2563EB]" />
          <span>Total time: 30 seconds</span>
        </div>
      </div>
    </section>
  )
}
