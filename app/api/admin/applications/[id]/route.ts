import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { createClient as createServerClient } from '@/lib/supabase/server'

// PATCH to update application status
export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params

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

        const body = await request.json()
        const { status, notes } = body

        if (!['pending', 'approved', 'rejected'].includes(status)) {
            return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
        }

        // Use service role to update
        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        )

        const { data, error } = await supabase
            .from('clinic_applications')
            .update({
                status,
                notes: notes || null,
                reviewed_at: new Date().toISOString(),
                reviewed_by: user.id,
            })
            .eq('id', id)
            .select()
            .single()

        if (error) {
            console.error('Failed to update application:', error)
            return NextResponse.json({ error: 'Failed to update' }, { status: 500 })
        }

        return NextResponse.json({ application: data })
    } catch (error) {
        console.error('Application update error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
