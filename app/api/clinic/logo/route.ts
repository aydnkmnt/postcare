import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

interface ClinicRecord {
    id: string;
    logo_url: string | null;
}

// POST /api/clinic/logo - Upload clinic logo
export async function POST(request: Request) {
    try {
        const supabase = await createClient()

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        // Get clinic to verify ownership
        const { data: clinic, error: clinicError } = await supabase
            .from('clinics')
            .select('id')
            .eq('user_id', user.id)
            .single() as { data: ClinicRecord | null, error: unknown }

        if (clinicError || !clinic) {
            return NextResponse.json(
                { error: 'Clinic not found' },
                { status: 404 }
            )
        }

        // Get form data
        const formData = await request.formData()
        const file = formData.get('file') as File | null

        if (!file) {
            return NextResponse.json(
                { error: 'No file provided' },
                { status: 400 }
            )
        }

        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json(
                { error: 'Invalid file type. Use JPG, PNG, or WebP.' },
                { status: 400 }
            )
        }

        // Validate file size (max 2MB)
        if (file.size > 2 * 1024 * 1024) {
            return NextResponse.json(
                { error: 'File too large. Maximum 2MB.' },
                { status: 400 }
            )
        }

        // Generate unique filename
        const ext = file.name.split('.').pop()
        const filename = `${clinic.id}/logo.${ext}`

        // Convert file to buffer
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        // Upload to Supabase Storage
        const { error: uploadError } = await supabase.storage
            .from('clinic-logos')
            .upload(filename, buffer, {
                contentType: file.type,
                upsert: true,
            })

        if (uploadError) {
            console.error('Upload error:', uploadError)
            return NextResponse.json(
                { error: 'Failed to upload logo' },
                { status: 500 }
            )
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
            .from('clinic-logos')
            .getPublicUrl(filename)

        // Update clinic with logo URL
        const { error: updateError } = await supabase
            .from('clinics')
            .update({
                logo_url: publicUrl,
                updated_at: new Date().toISOString(),
            } as { logo_url: string; updated_at: string })
            .eq('id', clinic.id)

        if (updateError) {
            console.error('Update error:', updateError)
            return NextResponse.json(
                { error: 'Failed to save logo URL' },
                { status: 500 }
            )
        }

        return NextResponse.json({
            success: true,
            logo_url: publicUrl,
        })

    } catch (error) {
        console.error('Logo upload error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

// DELETE /api/clinic/logo - Remove clinic logo
export async function DELETE() {
    try {
        const supabase = await createClient()

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        const { data: clinic } = await supabase
            .from('clinics')
            .select('id, logo_url')
            .eq('user_id', user.id)
            .single() as { data: ClinicRecord | null, error: unknown }

        if (!clinic) {
            return NextResponse.json(
                { error: 'Clinic not found' },
                { status: 404 }
            )
        }

        // Delete from storage if exists
        if (clinic.logo_url) {
            const filePath = `${clinic.id}/logo`
            await supabase.storage.from('clinic-logos').remove([`${filePath}.png`, `${filePath}.jpg`, `${filePath}.jpeg`, `${filePath}.webp`])
        }

        // Clear logo URL in database
        await supabase
            .from('clinics')
            .update({ logo_url: null, updated_at: new Date().toISOString() })
            .eq('id', clinic.id)

        return NextResponse.json({ success: true })

    } catch (error) {
        console.error('Logo delete error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
