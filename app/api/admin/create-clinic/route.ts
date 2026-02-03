import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { createClient as createServerClient } from '@/lib/supabase/server'
import { sendEmail, emailTemplates } from '@/lib/email'
import { isAdmin } from '@/lib/admin'

// API route to create a clinic account for an approved application
export async function POST(request: Request) {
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

        const {
            applicationId,
            email,
            password,
            clinicName,
            plan,
            phone,
        } = body

        // Validate required fields
        if (!applicationId || !email || !password || !clinicName) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Validate password strength
        if (password.length < 8) {
            return NextResponse.json(
                { error: 'Password must be at least 8 characters' },
                { status: 400 }
            )
        }

        // Use service role to create users and bypass RLS
        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        )

        // Check if user already exists
        const { data: existingUsers } = await supabase.auth.admin.listUsers()
        const userExists = existingUsers?.users?.some(u => u.email === email)

        if (userExists) {
            return NextResponse.json(
                { error: 'A user with this email already exists' },
                { status: 400 }
            )
        }

        // Create the auth user
        const { data: authData, error: authError } = await supabase.auth.admin.createUser({
            email,
            password,
            email_confirm: true, // Auto-confirm the email
            user_metadata: { clinic_name: clinicName },
        })

        if (authError || !authData.user) {
            console.error('Failed to create auth user:', authError)
            return NextResponse.json(
                { error: authError?.message || 'Failed to create user account' },
                { status: 500 }
            )
        }

        // Update the clinic record created by the database trigger (handle_new_user)
        // The trigger auto-creates a clinic with default name when auth user is created
        const { data: clinicData, error: clinicError } = await supabase
            .from('clinics')
            .update({
                clinic_name: clinicName,
                phone: phone || null,
                plan: plan || 'starter',
                status: 'active',
            })
            .eq('user_id', authData.user.id)
            .select()
            .single()

        if (clinicError) {
            // If clinic update fails, delete the auth user (trigger-created clinic will cascade)
            await supabase.auth.admin.deleteUser(authData.user.id)
            console.error('Failed to update clinic record:', clinicError)
            return NextResponse.json(
                { error: 'Failed to create clinic record' },
                { status: 500 }
            )
        }

        // Update application status to 'account_created'
        await supabase
            .from('clinic_applications')
            .update({ status: 'account_created' })
            .eq('id', applicationId)

        // Send welcome email with login credentials
        const welcomeEmail = emailTemplates.welcomeClinic({
            clinicName,
            email,
            password,
        });

        const emailSent = await sendEmail({
            to: email,
            subject: welcomeEmail.subject,
            html: welcomeEmail.html,
        });

        return NextResponse.json({
            success: true,
            message: 'Clinic account created successfully',
            clinicId: clinicData.id,
            userId: authData.user.id,
            emailSent,
        })

    } catch (error) {
        console.error('Create clinic error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
