import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'
import { isAdmin } from '@/lib/admin'

function getServiceClient() {
    return createServiceClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
}

// POST - Create new template (admin: global, clinic: clinic-specific)
export async function POST(request: Request) {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const body = await request.json()
        const { name, slug, category, duration_days, content } = body

        if (!name || !slug || !category || !duration_days || !content) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        const serviceClient = getServiceClient()

        // Admin: create global template (clinic_id = null)
        if (isAdmin(user.email)) {
            const { data: template, error } = await serviceClient
                .from('templates')
                .insert({
                    name, slug, category, duration_days, content,
                    is_active: true,
                })
                .select()
                .single()

            if (error) {
                console.error('Template create error:', error)
                if (error.code === '23505') {
                    return NextResponse.json({ error: 'A template with this slug already exists' }, { status: 400 })
                }
                return NextResponse.json({ error: 'Failed to create template' }, { status: 500 })
            }

            return NextResponse.json({ template }, { status: 201 })
        }

        // Clinic user: create clinic-specific template
        const { data: clinic } = await supabase
            .from('clinics')
            .select('id')
            .eq('user_id', user.id)
            .single()

        if (!clinic) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
        }

        const { data: template, error } = await serviceClient
            .from('templates')
            .insert({
                name, slug, category, duration_days, content,
                is_active: true,
                clinic_id: clinic.id,
            })
            .select()
            .single()

        if (error) {
            console.error('Template create error:', error)
            if (error.code === '23505') {
                return NextResponse.json({ error: 'A template with this slug already exists' }, { status: 400 })
            }
            return NextResponse.json({ error: 'Failed to create template' }, { status: 500 })
        }

        return NextResponse.json({ template }, { status: 201 })
    } catch (error) {
        console.error('Template create error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
