import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'

// Generate 8-character alphanumeric code using crypto
function generateUniqueCode(): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
    const array = new Uint8Array(8)
    crypto.getRandomValues(array)
    return Array.from(array, (byte) => chars[byte % chars.length]).join('')
}

export async function POST(request: Request) {
    try {
        const supabase = await createClient()

        // 1. Get the current user
        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        // 2. Get the request body
        const body = await request.json()
        const { template_id, patient_name, procedure_date } = body

        if (!template_id || !patient_name || !procedure_date) {
            return NextResponse.json(
                { error: 'Missing required fields: template_id, patient_name, procedure_date' },
                { status: 400 }
            )
        }

        // 3. Get the clinic
        const { data: clinic, error: clinicError } = await supabase
            .from('clinics')
            .select('id, credits')
            .eq('user_id', user.id)
            .single()

        if (clinicError || !clinic) {
            return NextResponse.json(
                { error: 'Clinic not found' },
                { status: 404 }
            )
        }

        if (clinic.credits < 1) {
            return NextResponse.json(
                { error: 'Insufficient credits. Please purchase more credits to create links.' },
                { status: 402 }
            )
        }

        // 4. Atomically deduct credit using RPC to prevent race conditions
        const serviceClient = createServiceClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        )

        const { data: remainingCredits, error: deductError } = await serviceClient
            .rpc('deduct_credit', { p_clinic_id: clinic.id })

        if (deductError) {
            console.error('Credit deduction error:', deductError)
            return NextResponse.json(
                { error: 'Insufficient credits. Please purchase more credits to create links.' },
                { status: 402 }
            )
        }

        // 5. Generate unique code (with retry for collisions)
        let uniqueCode = generateUniqueCode()
        let attempts = 0
        const maxAttempts = 5

        while (attempts < maxAttempts) {
            const { data: existingLink } = await supabase
                .from('links')
                .select('id')
                .eq('unique_code', uniqueCode)
                .single()

            if (!existingLink) break

            uniqueCode = generateUniqueCode()
            attempts++
        }

        if (attempts >= maxAttempts) {
            // Refund the credit since we couldn't create the link
            await serviceClient
                .from('clinics')
                .update({ credits: remainingCredits + 1 })
                .eq('id', clinic.id)

            return NextResponse.json(
                { error: 'Failed to generate unique code. Please try again.' },
                { status: 500 }
            )
        }

        // 6. Create the link
        const { data: link, error: linkError } = await supabase
            .from('links')
            .insert({
                clinic_id: clinic.id,
                unique_code: uniqueCode,
                patient_name,
                template_id,
                procedure_date,
            })
            .select()
            .single()

        if (linkError) {
            console.error('Link creation error:', linkError)
            // Refund the credit since link creation failed
            await serviceClient
                .from('clinics')
                .update({ credits: remainingCredits + 1 })
                .eq('id', clinic.id)

            return NextResponse.json(
                { error: 'Failed to create link' },
                { status: 500 }
            )
        }

        // 7. Return success with link URL
        const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
        const linkUrl = `${appUrl}/p/${uniqueCode}`

        return NextResponse.json({
            success: true,
            link: {
                id: link.id,
                unique_code: uniqueCode,
                url: linkUrl,
                patient_name,
            },
            credits_remaining: remainingCredits,
        })

    } catch (error) {
        console.error('Create link error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
