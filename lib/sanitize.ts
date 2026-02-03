/**
 * HTML escaping utility for use in email templates and other HTML contexts.
 * Prevents XSS by escaping special characters in user-provided strings.
 */

const escapeMap: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
}

/**
 * Escape HTML special characters in a string.
 */
export function escapeHtml(str: string): string {
    return str.replace(/[&<>"']/g, (char) => escapeMap[char] || char)
}

/**
 * Sanitize a URL for use in href attributes.
 * Blocks javascript: and data: protocols.
 */
export function sanitizeUrl(url: string): string {
    const trimmed = url.trim()
    if (/^(javascript|data|vbscript):/i.test(trimmed)) {
        return '#'
    }
    return escapeHtml(trimmed)
}
