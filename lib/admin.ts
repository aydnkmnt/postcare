/**
 * Shared admin authorization utility.
 * Centralizes the admin email check to avoid inconsistencies
 * (case sensitivity, whitespace issues) across routes.
 */

const adminEmailsCache: string[] | null = null

function getAdminEmails(): string[] {
    if (adminEmailsCache) return adminEmailsCache
    return (process.env.ADMIN_EMAILS || '')
        .split(',')
        .map(e => e.trim().toLowerCase())
        .filter(Boolean)
}

/**
 * Check if a given email belongs to an admin user.
 * Normalizes both the input and the env var list to lowercase + trimmed.
 */
export function isAdmin(email: string | undefined | null): boolean {
    if (!email) return false
    const adminEmails = getAdminEmails()
    return adminEmails.includes(email.trim().toLowerCase())
}
