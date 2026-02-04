export const CREDIT_PACKAGES = {
    starter: {
        name: 'Starter',
        credits: 50,
        priceInCents: 2900,
        description: 'Perfect to try it out',
    },
    professional: {
        name: 'Professional',
        credits: 150,
        priceInCents: 5900,
        description: 'Most popular choice',
        popular: true,
    },
    clinic: {
        name: 'Clinic',
        credits: 400,
        priceInCents: 9900,
        description: 'For high-volume clinics',
    },
} as const

export type PackageKey = keyof typeof CREDIT_PACKAGES

export function formatPrice(cents: number): string {
    return `$${(cents / 100).toFixed(0)}`
}

export function pricePerLink(cents: number, credits: number): string {
    return `$${(cents / 100 / credits).toFixed(2)}`
}
