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
            transactionsResult
        ] = await Promise.all([
            supabase.from('clinics').select('*').order('created_at', { ascending: false }),
            supabase.from('links').select('*, clinic:clinics(clinic_name)').order('created_at', { ascending: false }),
            supabase.from('transactions').select('*, clinic:clinics(clinic_name)').order('created_at', { ascending: false }).limit(10)
        ])

        const clinics = clinicsResult.data || []
        const links = linksResult.data || []
        const transactions = transactionsResult.data || []

        // Calculate stats
        const totalClinics = clinics.length
        const totalLinks = links.length
        const totalViews = links.reduce((sum, l) => sum + (l.view_count || 0), 0)
        const viewedLinks = links.filter(l => (l.view_count || 0) > 0).length
        const viewRate = totalLinks > 0 ? (viewedLinks / totalLinks) * 100 : 0

        // This month's revenue
        const now = new Date()
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
        const completedTransactions = transactions.filter(t => t.status === 'completed')
        const monthlyRevenue = completedTransactions
            .filter(t => new Date(t.created_at) >= startOfMonth)
            .reduce((sum, t) => sum + (t.amount || 0), 0) / 100

        // Calculate link counts per clinic
        const linkCountByClinic: Record<string, number> = {}
        links.forEach(l => {
            linkCountByClinic[l.clinic_id] = (linkCountByClinic[l.clinic_id] || 0) + 1
        })

        // Recent clinics with all fields
        const recentClinics = clinics.slice(0, 10).map(c => ({
            id: c.id,
            clinic_name: c.clinic_name,
            email: c.email,
            plan: c.plan || 'starter',
            status: c.status || (c.credits > 0 ? 'active' : 'expired'),
            credits: c.credits,
            created_at: c.created_at,
            link_count: linkCountByClinic[c.id] || 0,
        }))

        return NextResponse.json({
            totalClinics,
            totalLinks,
            monthlyRevenue,
            viewRate,
            recentClinics,
            recentTransactions: transactions,
        })
    } catch (error) {
        console.error('Admin stats error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
