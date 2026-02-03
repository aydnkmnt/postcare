import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// API route to get clinic dashboard stats
export async function GET() {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Get clinic for this user
        const { data: clinic } = await supabase
            .from('clinics')
            .select('*')
            .eq('user_id', user.id)
            .single()

        if (!clinic) {
            return NextResponse.json({ error: 'Clinic not found' }, { status: 404 })
        }

        // Get links for this clinic
        const { data: links } = await supabase
            .from('links')
            .select('*, template:templates(name, category)')
            .eq('clinic_id', clinic.id)
            .order('created_at', { ascending: false })

        // Get templates for quick send
        const { data: templates } = await supabase
            .from('templates')
            .select('*')
            .eq('is_active', true)
            .order('name')

        const allLinks = links || []
        const allTemplates = templates || []

        // Calculate stats
        const totalLinks = allLinks.length
        const totalViews = allLinks.reduce((sum, l) => sum + (l.view_count || 0), 0)
        const viewedLinks = allLinks.filter(l => (l.view_count || 0) > 0).length
        const viewRate = totalLinks > 0 ? (viewedLinks / totalLinks) * 100 : 0

        // Recent links (last 5)
        const recentLinks = allLinks.slice(0, 5).map(link => ({
            id: link.id,
            patient: link.patient_name || 'Unknown',
            procedure: link.template?.name || 'Unknown',
            sentAt: link.created_at,
            status: (link.view_count || 0) > 0 ? 'viewed' : 'sent',
            views: link.view_count || 0,
            link: `${process.env.NEXT_PUBLIC_APP_URL}/p/${link.unique_code}`,
            uniqueCode: link.unique_code,
        }))

        // Template usage counts for Quick Send
        const templateUsage: Record<string, number> = {}
        allLinks.forEach(link => {
            const templateName = link.template?.name
            if (templateName) {
                templateUsage[templateName] = (templateUsage[templateName] || 0) + 1
            }
        })

        const quickTemplates = allTemplates.slice(0, 4).map(t => ({
            id: t.id,
            name: t.name,
            slug: t.slug,
            count: templateUsage[t.name] || 0,
        }))

        return NextResponse.json({
            clinicName: clinic.clinic_name,
            stats: {
                linksSent: totalLinks,
                totalViews,
                creditsLeft: clinic.credits,
                viewRate: viewRate.toFixed(0),
            },
            recentLinks,
            quickTemplates,
        })
    } catch (error) {
        console.error('Clinic dashboard error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
