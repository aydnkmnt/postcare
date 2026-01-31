import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { createClient as createServerClient } from '@/lib/supabase/server'

// Admin API route to get platform statistics
export async function GET() {
    try {
        // Verify user is admin via server client
        const serverClient = await createServerClient()
        const { data: { user } } = await serverClient.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const adminEmails = process.env.ADMIN_EMAILS?.split(',') || []
        if (!adminEmails.includes(user.email || '')) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
        }

        // Use service role client to bypass RLS
        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        )

        // Fetch all statistics in parallel
        const [
            clinicsResult,
            linksResult,
            templatesResult,
            transactionsResult
        ] = await Promise.all([
            supabase.from('clinics').select('*'),
            supabase.from('links').select('*, templates(name, category)').eq('is_active', true).order('created_at', { ascending: false }),
            supabase.from('templates').select('*').eq('is_active', true),
            supabase.from('transactions').select('*, clinics(clinic_name)').order('created_at', { ascending: false }).limit(10)
        ])

        const clinics = clinicsResult.data || []
        const links = linksResult.data || []
        const templates = templatesResult.data || []
        const transactions = transactionsResult.data || []

        // Calculate stats
        const totalClinics = clinics.length
        const totalLinks = links.length
        const totalViews = links.reduce((sum, l) => sum + (l.view_count || 0), 0)
        const viewedLinks = links.filter(l => (l.view_count || 0) > 0).length
        const viewRate = totalLinks > 0 ? ((viewedLinks / totalLinks) * 100).toFixed(1) : '0'

        // Recent clinics (last 10)
        const recentClinics = clinics
            .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
            .slice(0, 10)
            .map(c => ({
                id: c.id,
                name: c.clinic_name,
                email: c.email,
                credits: c.credits,
                linksCount: links.filter(l => l.clinic_id === c.id).length,
                joinedAt: c.created_at
            }))

        return NextResponse.json({
            stats: {
                totalClinics,
                totalLinks,
                totalViews,
                viewRate: `${viewRate}%`,
                totalTemplates: templates.length,
                avgLinksPerClinic: totalClinics > 0 ? (totalLinks / totalClinics).toFixed(1) : '0'
            },
            recentClinics,
            recentLinks: links.slice(0, 10),
            recentTransactions: transactions,
            templates
        })
    } catch (error) {
        console.error('Admin stats error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
