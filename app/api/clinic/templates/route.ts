import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// API route to get templates with clinic-specific usage stats
export async function GET() {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Get clinic
        const { data: clinic } = await supabase
            .from('clinics')
            .select('id')
            .eq('user_id', user.id)
            .single()

        if (!clinic) {
            return NextResponse.json({ error: 'Clinic not found' }, { status: 404 })
        }

        // Fetch active templates
        const { data: templates, error } = await supabase
            .from('templates')
            .select('id, slug, name, category, duration_days, is_active, created_at')
            .eq('is_active', true)
            .order('category')
            .order('name')

        if (error) {
            console.error('Templates fetch error:', error)
            return NextResponse.json({ error: 'Failed to fetch templates' }, { status: 500 })
        }

        // Get link counts per template for this clinic
        const { data: links } = await supabase
            .from('links')
            .select('template_id')
            .eq('clinic_id', clinic.id)

        // Count usage per template
        const usageCounts: Record<string, number> = {}
        links?.forEach(link => {
            usageCounts[link.template_id] = (usageCounts[link.template_id] || 0) + 1
        })

        // Add usage stats to templates
        const templatesWithStats = (templates || []).map(t => ({
            ...t,
            timesSent: usageCounts[t.id] || 0,
        }))

        // Get unique categories
        const categories = [...new Set(templates?.map(t => t.category) || [])]

        return NextResponse.json({
            templates: templatesWithStats,
            categories: ['All', ...categories],
        })
    } catch (error) {
        console.error('Templates error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
