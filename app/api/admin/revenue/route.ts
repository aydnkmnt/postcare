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

        // Fetch transactions with clinic info
        const { data: transactions, error } = await supabase
            .from('transactions')
            .select(`
                *,
                clinic:clinics(clinic_name, email)
            `)
            .order('created_at', { ascending: false })

        if (error) {
            console.error('Failed to fetch transactions:', error)
            return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 })
        }

        // Calculate stats
        const completedTransactions = transactions?.filter(t => t.status === 'completed') || []
        const totalRevenue = completedTransactions.reduce((sum, t) => sum + (t.amount || 0), 0) / 100

        // This month's revenue
        const now = new Date()
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
        const thisMonthTransactions = completedTransactions.filter(
            t => new Date(t.created_at) >= startOfMonth
        )
        const thisMonthRevenue = thisMonthTransactions.reduce((sum, t) => sum + (t.amount || 0), 0) / 100

        // Unique clinics with transactions
        const uniqueClinics = new Set(completedTransactions.map(t => t.clinic_id))
        const avgPerClinic = uniqueClinics.size > 0 ? totalRevenue / uniqueClinics.size : 0

        return NextResponse.json({
            totalRevenue,
            thisMonthRevenue,
            transactionCount: transactions?.length || 0,
            avgPerClinic,
            transactions: transactions || [],
        })
    } catch (error) {
        console.error('Revenue fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
