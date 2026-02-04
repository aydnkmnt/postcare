import { Logo } from "@/components/logo"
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
                            <Logo />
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
