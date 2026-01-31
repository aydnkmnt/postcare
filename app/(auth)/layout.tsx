import { Heart } from "lucide-react"
import Link from "next/link"

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Simple Header */}
            <header className="border-b border-border bg-background/95 backdrop-blur">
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

            {/* Auth Content */}
            <main className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    {children}
                </div>
            </main>

            {/* Simple Footer */}
            <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
                <p>© {new Date().getFullYear()} Postcare. All rights reserved.</p>
            </footer>
        </div>
    )
}
