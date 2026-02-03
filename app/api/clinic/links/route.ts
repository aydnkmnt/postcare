import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// API route to get clinic's sent links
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

        // Get all links for this clinic
        const { data: links } = await supabase
            .from('links')
            .select('*, template:templates(name, category)')
            .eq('clinic_id', clinic.id)
            .eq('is_active', true)
            .order('created_at', { ascending: false })

        const allLinks = links || []

        // Calculate stats
        const totalLinks = allLinks.length
        const totalViews = allLinks.reduce((sum, l) => sum + (l.view_count || 0), 0)
        const viewedLinks = allLinks.filter(l => (l.view_count || 0) > 0).length
        const viewRate = totalLinks > 0 ? (viewedLinks / totalLinks) * 100 : 0

        // Format links for display
        const formattedLinks = allLinks.map(link => ({
            id: link.id,
            patient: link.patient_name || 'Unknown',
            procedure: link.template?.name || 'Unknown',
            link: `${process.env.NEXT_PUBLIC_APP_URL}/p/${link.unique_code}`,
            uniqueCode: link.unique_code,
            sentAt: link.created_at,
            status: (link.view_count || 0) > 0 ? 'viewed' : 'sent',
            views: link.view_count || 0,
            lastViewed: link.last_viewed_at,
        }))

        return NextResponse.json({
            links: formattedLinks,
            stats: {
                totalLinks,
                viewRate: viewRate.toFixed(0),
                totalViews,
            }
        })
    } catch (error) {
        console.error('Clinic links error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
