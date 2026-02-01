import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// API route to save clinic application submissions
export async function POST(request: Request) {
    try {
        const body = await request.json()

        const {
            clinicName,
            yourName,
            email,
            phone,
            website,
            social,
            patientsPerMonth,
            package: selectedPackage,
        } = body

        // Validate required fields
        if (!clinicName || !yourName || !email || !phone || !website || !patientsPerMonth || !selectedPackage) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Use service role to bypass RLS
        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        )

        // Insert application into database
        const { data, error } = await supabase
            .from('clinic_applications')
            .insert({
                clinic_name: clinicName,
                contact_name: yourName,
                email,
                phone,
                website,
                social_media: social || null,
                patients_per_month: patientsPerMonth,
                selected_package: selectedPackage,
                status: 'pending',
            })
            .select()
            .single()

        if (error) {
            console.error('Failed to save application:', error)
            return NextResponse.json(
                { error: 'Failed to submit application' },
                { status: 500 }
            )
        }

        return NextResponse.json({
            success: true,
            message: 'Application submitted successfully',
            applicationId: data.id
        })

    } catch (error) {
        console.error('Application submission error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
