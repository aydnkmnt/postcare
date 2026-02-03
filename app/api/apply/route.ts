import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { sendEmail, emailTemplates } from '@/lib/email'
import { z } from 'zod'

const applySchema = z.object({
    clinicName: z.string().min(1).max(200),
    yourName: z.string().min(1).max(200),
    email: z.string().email().max(254),
    phone: z.string().min(1).max(50),
    website: z.string().url().max(500),
    social: z.string().max(500).optional(),
    patientsPerMonth: z.string().min(1),
    package: z.string().min(1),
})

// API route to save clinic application submissions
export async function POST(request: Request) {
    try {
        const body = await request.json()

        const parsed = applySchema.safeParse(body)
        if (!parsed.success) {
            return NextResponse.json({ error: 'Invalid input', details: parsed.error.flatten().fieldErrors }, { status: 400 })
        }

        const {
            clinicName,
            yourName,
            email,
            phone,
            website,
            social,
            patientsPerMonth,
            package: selectedPackage,
        } = parsed.data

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

        // Send email notification to admin (non-blocking)
        const emailContent = emailTemplates.newApplication({
            clinicName,
            contactName: yourName,
            email,
            phone,
            website,
            selectedPackage,
            patientsPerMonth,
        });

        sendEmail({
            to: 'contact@postcare.link',
            subject: emailContent.subject,
            html: emailContent.html,
        }).catch(err => console.error('Email notification failed:', err));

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
