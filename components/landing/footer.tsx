import { Heart, Mail } from "lucide-react"

const footerLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "mailto:contact@postcare.link" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Logo & tagline */}
          <div>
            <a href="https://postcare.link" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]">
                <Heart className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground">Postcare</span>
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              Post-care instructions and aftercare platform for aesthetic clinics.
              Send professional patient aftercare guides via a simple link.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="space-y-2">
            <a
              href="mailto:contact@postcare.link"
              className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              contact@postcare.link
            </a>
            <p className="text-xs text-muted-foreground">
              Built for clinics that care about their patients.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Postcare. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
