import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { createClient as createServerClient } from '@/lib/supabase/server'

export async function GET() {
    try {
        // Verify user is admin
        const serverClient = await createServerClient()
        const { data: { user } } = await serverClient.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const adminEmails = process.env.ADMIN_EMAILS?.split(',') || []
        if (!adminEmails.includes(user.email || '')) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
        }

        // Use service role to fetch all data
        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        )

        // Fetch global templates only (clinic_id IS NULL) and links
        const [templatesResult, linksResult] = await Promise.all([
            supabase.from('templates').select('*').is('clinic_id', null).order('name'),
            supabase.from('links').select('template_id'),
        ])

        const templates = templatesResult.data || []
        const links = linksResult.data || []

        // Calculate usage count per template
        const usageMap: Record<string, number> = {}
        links.forEach(link => {
            usageMap[link.template_id] = (usageMap[link.template_id] || 0) + 1
        })

        // Add usage count to templates
        const templatesWithUsage = templates.map(t => ({
            ...t,
            usage_count: usageMap[t.id] || 0,
        }))

        // Get unique categories
        const categories = [...new Set(templates.map(t => t.category))].filter(Boolean)

        // Total usage
        const totalUsage = links.length

        return NextResponse.json({
            templates: templatesWithUsage,
            categories,
            totalUsage,
        })
    } catch (error) {
        console.error('Templates fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
