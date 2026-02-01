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

        // Fetch links with templates and clinics
        const [linksResult, templatesResult, clinicsResult] = await Promise.all([
            supabase.from('links').select(`
                *,
                template:templates(name),
                clinic:clinics(clinic_name)
            `),
            supabase.from('templates').select('*'),
            supabase.from('clinics').select('*'),
        ])

        const links = linksResult.data || []
        const templates = templatesResult.data || []
        const clinics = clinicsResult.data || []

        // Calculate total views
        const totalViews = links.reduce((sum, link) => sum + (link.view_count || 0), 0)
        const totalLinks = links.length

        // View rate (links that have been viewed at least once)
        const viewedLinks = links.filter(l => l.view_count > 0).length
        const viewRate = totalLinks > 0 ? (viewedLinks / totalLinks) * 100 : 0

        // Top templates by usage
        const templateUsage: Record<string, number> = {}
        links.forEach(link => {
            const templateName = link.template?.name || 'Unknown'
            templateUsage[templateName] = (templateUsage[templateName] || 0) + 1
        })
        const topTemplates = Object.entries(templateUsage)
            .map(([name, usage]) => ({
                name,
                usage,
                percentage: totalLinks > 0 ? (usage / totalLinks) * 100 : 0,
            }))
            .sort((a, b) => b.usage - a.usage)
            .slice(0, 5)

        // Top clinics by usage
        const clinicUsage: Record<string, { name: string; links: number; views: number }> = {}
        links.forEach(link => {
            const clinicName = link.clinic?.clinic_name || 'Unknown'
            if (!clinicUsage[clinicName]) {
                clinicUsage[clinicName] = { name: clinicName, links: 0, views: 0 }
            }
            clinicUsage[clinicName].links += 1
            clinicUsage[clinicName].views += link.view_count || 0
        })
        const topClinics = Object.values(clinicUsage)
            .sort((a, b) => b.links - a.links)
            .slice(0, 5)

        // Weekly data (last 7 days)
        const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
        const now = new Date()
        const weeklyData = []
        for (let i = 6; i >= 0; i--) {
            const date = new Date(now)
            date.setDate(date.getDate() - i)
            const dayName = weekDays[date.getDay()]
            const dayStart = new Date(date.setHours(0, 0, 0, 0))
            const dayEnd = new Date(date.setHours(23, 59, 59, 999))

            const dayLinks = links.filter(l => {
                const created = new Date(l.created_at)
                return created >= dayStart && created <= dayEnd
            })

            weeklyData.push({
                day: dayName,
                links: dayLinks.length,
                views: dayLinks.reduce((sum, l) => sum + (l.view_count || 0), 0),
            })
        }

        return NextResponse.json({
            totalViews,
            totalLinks,
            avgViewTime: 'N/A', // Would need session tracking for this
            viewRate,
            topTemplates,
            topClinics,
            weeklyData,
        })
    } catch (error) {
        console.error('Analytics fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
