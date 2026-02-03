import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// GET /api/clinic/settings - Get current clinic settings
export async function GET() {
    try {
        const supabase = await createClient()

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        // Get clinic data
        const { data: clinic, error: clinicError } = await supabase
            .from('clinics')
            .select('*')
            .eq('user_id', user.id)
            .single()

        if (clinicError || !clinic) {
            return NextResponse.json(
                { error: 'Clinic not found' },
                { status: 404 }
            )
        }

        // Get transaction history
        const { data: transactions } = await supabase
            .from('transactions')
            .select('*')
            .eq('clinic_id', clinic.id)
            .eq('status', 'completed')
            .order('created_at', { ascending: false })
            .limit(10)

        return NextResponse.json({
            clinic,
            transactions: transactions || [],
        })

    } catch (error) {
        console.error('Get settings error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

// PATCH /api/clinic/settings - Update clinic settings
export async function PATCH(request: Request) {
    try {
        const supabase = await createClient()

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        const body = await request.json()

        // Only allow updating specific fields
        const allowedFields = [
            'clinic_name',
            'phone',
            'website',
            'logo_url',
            'primary_color',
            'notify_link_viewed',
            'notify_weekly_summary',
            'notify_low_credits',
            'notify_product_updates',
        ]

        const updates: Record<string, unknown> = {}
        for (const field of allowedFields) {
            if (body[field] !== undefined) {
                updates[field] = body[field]
            }
        }

        if (Object.keys(updates).length === 0) {
            return NextResponse.json(
                { error: 'No valid fields to update' },
                { status: 400 }
            )
        }

        updates.updated_at = new Date().toISOString()

        const { data: clinic, error: updateError } = await supabase
            .from('clinics')
            .update(updates)
            .eq('user_id', user.id)
            .select()
            .single()

        if (updateError) {
            console.error('Update error:', updateError)
            return NextResponse.json(
                { error: 'Failed to update settings' },
                { status: 500 }
            )
        }

        return NextResponse.json({
            success: true,
            clinic,
        })

    } catch (error) {
        console.error('Update settings error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
