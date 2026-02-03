import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { createClient as createServerClient } from '@/lib/supabase/server'
import { isAdmin } from '@/lib/admin'

// POST /api/admin/clinics/[id]/credits - Add credits to a clinic
export async function POST(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        // Verify user is admin
        const serverClient = await createServerClient()
        const { data: { user } } = await serverClient.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        if (!isAdmin(user.email)) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
        }

        const body = await request.json()
        const { amount } = body
        if (typeof amount !== 'number' || !Number.isFinite(amount) || !Number.isInteger(amount) || amount < 1 || amount > 10000) {
            return NextResponse.json({ error: 'Amount must be a positive integer between 1 and 10000' }, { status: 400 })
        }

        // Use service role to update credits
        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        )

        // We need to fetch current credits first to increment
        // Or we can use an RPC if available, but fetch-update is simpler given the constraints
        const { id } = await params
        const { data: clinic, error: fetchError } = await supabase
            .from('clinics')
            .select('credits')
            .eq('id', id)
            .single()

        if (fetchError || !clinic) {
            return NextResponse.json({ error: 'Clinic not found' }, { status: 404 })
        }

        const newCredits = (clinic.credits || 0) + amount

        const { error: updateError } = await supabase
            .from('clinics')
            .update({
                credits: newCredits,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)

        if (updateError) {
            console.error('Failed to update credits:', updateError)
            return NextResponse.json({ error: 'Failed to update credits' }, { status: 500 })
        }

        return NextResponse.json({ success: true, newCredits })
    } catch (error) {
        console.error('Credit update error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
