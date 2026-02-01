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

        // Fetch clinics, links, and transactions
        const [clinicsResult, linksResult, transactionsResult] = await Promise.all([
            supabase.from('clinics').select('*').order('created_at', { ascending: false }),
            supabase.from('links').select('clinic_id, view_count'),
            supabase.from('transactions').select('clinic_id, amount, status'),
        ])

        const clinics = clinicsResult.data || []
        const links = linksResult.data || []
        const transactions = transactionsResult.data || []

        // Calculate link counts per clinic
        const linkCounts: Record<string, number> = {}
        const viewCounts: Record<string, number> = {}
        links.forEach(link => {
            linkCounts[link.clinic_id] = (linkCounts[link.clinic_id] || 0) + 1
            viewCounts[link.clinic_id] = (viewCounts[link.clinic_id] || 0) + (link.view_count || 0)
        })

        // Calculate revenue per clinic
        const revenueCounts: Record<string, number> = {}
        transactions
            .filter(t => t.status === 'completed')
            .forEach(tx => {
                revenueCounts[tx.clinic_id] = (revenueCounts[tx.clinic_id] || 0) + (tx.amount || 0)
            })

        // Add computed stats to clinics
        const clinicsWithStats = clinics.map(c => ({
            ...c,
            // Provide defaults for new fields if they don't exist yet
            plan: c.plan || 'starter',
            status: c.status || (c.credits > 0 ? 'active' : 'expired'),
            phone: c.phone || null,
            last_active_at: c.last_active_at || c.updated_at,
            link_count: linkCounts[c.id] || 0,
            total_views: viewCounts[c.id] || 0,
            total_revenue: (revenueCounts[c.id] || 0) / 100,
        }))

        // Calculate totals
        const totalLinks = links.length
        const totalRevenue = transactions
            .filter(t => t.status === 'completed')
            .reduce((sum, t) => sum + (t.amount || 0), 0) / 100

        return NextResponse.json({
            clinics: clinicsWithStats,
            totalLinks,
            totalRevenue,
        })
    } catch (error) {
        console.error('Clinics fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
