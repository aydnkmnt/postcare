import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        const supabase = await createClient()

        // 1. Get the current user
        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        // 2. Get the clinic
        const { data: clinic, error: clinicError } = await supabase
            .from('clinics')
            .select('id')
            .eq('user_id', user.id)
            .single()

        if (clinicError || !clinic) {
            return NextResponse.json(
                { error: 'Clinic not found' },
                { status: 404 }
            )
        }

        // 3. Verify ownership and soft delete
        const { data: link, error: linkError } = await supabase
            .from('links')
            .update({ is_active: false })
            .eq('id', id)
            .eq('clinic_id', clinic.id)
            .select()
            .single()

        if (linkError || !link) {
            return NextResponse.json(
                { error: 'Link not found or unauthorized' },
                { status: 404 }
            )
        }

        return NextResponse.json({
            success: true,
            message: 'Link deleted successfully',
        })

    } catch (error) {
        console.error('Delete link error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
