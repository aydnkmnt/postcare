import { Shuffle, RefreshCw, HelpCircle } from "lucide-react"

const problems = [
  {
    icon: Shuffle,
    title: "Lost in WhatsApp Chaos",
    description: "Patients can't find your instructions buried in chat history. They keep asking the same questions.",
  },
  {
    icon: RefreshCw,
    title: "Copy-Paste Repetition",
    description: "Typing the same aftercare instructions over and over wastes hours every week.",
  },
  {
    icon: HelpCircle,
    title: "Instructions Get Forgotten",
    description: "Patients forget what you told them, leading to more calls and potential complications.",
  },
]

export function Problem() {
  return (
    <section className="bg-secondary/50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium uppercase tracking-wider text-[#2563EB]">
          Sound Familiar?
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="rounded-xl border border-border bg-background p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#2563EB]/10">
                <problem.icon className="h-6 w-6 text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {problem.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
