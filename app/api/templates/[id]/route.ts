import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'
import { isAdmin } from '@/lib/admin'

interface RouteParams {
    params: Promise<{ id: string }>
}

function getServiceClient() {
    return createServiceClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
}

// GET single template with full content
export async function GET(request: Request, { params }: RouteParams) {
    try {
        const { id } = await params
        const supabase = await createClient()

        const { data: template, error } = await supabase
            .from('templates')
            .select('*')
            .eq('id', id)
            .single()

        if (error || !template) {
            return NextResponse.json({ error: 'Template not found' }, { status: 404 })
        }

        return NextResponse.json({ template })
    } catch (error) {
        console.error('Template fetch error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

// PUT - Update template (admin direct, clinic clone-on-save)
export async function PUT(request: Request, { params }: RouteParams) {
    try {
        const { id } = await params
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const body = await request.json()
        const { name, slug, category, duration_days, content, is_active } = body
        const serviceClient = getServiceClient()

        // ADMIN: update the template directly
        if (isAdmin(user.email)) {
            const { data: template, error } = await serviceClient
                .from('templates')
                .update({
                    name, slug, category, duration_days, content,
                    is_active: is_active !== undefined ? is_active : true,
                })
                .eq('id', id)
                .select()
                .single()

            if (error) {
                console.error('Template update error:', error)
                return NextResponse.json({ error: error.message || 'Failed to update template' }, { status: 500 })
            }
            return NextResponse.json({ template })
        }

        // CLINIC: clone-on-save
        const { data: clinic } = await supabase
            .from('clinics')
            .select('id')
            .eq('user_id', user.id)
            .single()

        if (!clinic) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
        }

        // Fetch the template being edited
        const { data: existingTemplate } = await serviceClient
            .from('templates')
            .select('*')
            .eq('id', id)
            .single()

        if (!existingTemplate) {
            return NextResponse.json({ error: 'Template not found' }, { status: 404 })
        }

        // Case A: This IS the clinic's own template - update in place
        if (existingTemplate.clinic_id === clinic.id) {
            const { data: template, error } = await serviceClient
                .from('templates')
                .update({
                    name, slug, category, duration_days, content,
                    is_active: is_active !== undefined ? is_active : true,
                })
                .eq('id', id)
                .select()
                .single()

            if (error) {
                return NextResponse.json({ error: error.message || 'Failed to update template' }, { status: 500 })
            }
            return NextResponse.json({ template, cloned: false })
        }

        // Case B/C: Global or another clinic's template - check for existing clone
        const originalId = existingTemplate.clinic_id === null
            ? id
            : (existingTemplate.original_template_id || id)

        const { data: existingClone } = await serviceClient
            .from('templates')
            .select('*')
            .eq('original_template_id', originalId)
            .eq('clinic_id', clinic.id)
            .single()

        if (existingClone) {
            // Clone already exists - update it
            const { data: template, error } = await serviceClient
                .from('templates')
                .update({
                    name, slug, category, duration_days, content,
                    is_active: is_active !== undefined ? is_active : true,
                })
                .eq('id', existingClone.id)
                .select()
                .single()

            if (error) {
                return NextResponse.json({ error: error.message || 'Failed to update template' }, { status: 500 })
            }
            return NextResponse.json({ template, cloned: false })
        }

        // No clone yet - create one
        const { data: clonedTemplate, error: cloneError } = await serviceClient
            .from('templates')
            .insert({
                name,
                slug,
                category,
                duration_days,
                content,
                is_active: is_active !== undefined ? is_active : true,
                clinic_id: clinic.id,
                original_template_id: originalId,
            })
            .select()
            .single()

        if (cloneError) {
            console.error('Template clone error:', cloneError)
            return NextResponse.json({ error: cloneError.message || 'Failed to clone template' }, { status: 500 })
        }

        return NextResponse.json({ template: clonedTemplate, cloned: true })
    } catch (error) {
        console.error('Template update error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

// DELETE - Deactivate template (admin any, clinic own only)
export async function DELETE(request: Request, { params }: RouteParams) {
    try {
        const { id } = await params
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const serviceClient = getServiceClient()

        // Admin: can deactivate any template
        if (isAdmin(user.email)) {
            const { error } = await serviceClient
                .from('templates')
                .update({ is_active: false })
                .eq('id', id)

            if (error) {
                return NextResponse.json({ error: 'Failed to delete template' }, { status: 500 })
            }
            return NextResponse.json({ success: true })
        }

        // Clinic: can only deactivate own templates
        const { data: clinic } = await supabase
            .from('clinics')
            .select('id')
            .eq('user_id', user.id)
            .single()

        if (!clinic) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
        }

        const { error } = await serviceClient
            .from('templates')
            .update({ is_active: false })
            .eq('id', id)
            .eq('clinic_id', clinic.id)

        if (error) {
            return NextResponse.json({ error: 'Failed to delete template' }, { status: 500 })
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Template delete error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
