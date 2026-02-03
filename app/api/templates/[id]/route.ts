import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isAdmin } from '@/lib/admin'

interface RouteParams {
    params: Promise<{ id: string }>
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

// PUT - Update template (admin only)
export async function PUT(request: Request, { params }: RouteParams) {
    try {
        const { id } = await params
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        if (!isAdmin(user.email)) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
        }

        const body = await request.json()
        const { name, slug, category, duration_days, content, is_active } = body

        // Use service role client to bypass RLS for admin updates
        const { createClient: createServiceClient } = await import('@supabase/supabase-js')
        const serviceClient = createServiceClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        )

        const { data: template, error } = await serviceClient
            .from('templates')
            .update({
                name,
                slug,
                category,
                duration_days,
                content,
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
    } catch (error) {
        console.error('Template update error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

// DELETE - Deactivate template (admin only)
export async function DELETE(request: Request, { params }: RouteParams) {
    try {
        const { id } = await params
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        if (!isAdmin(user.email)) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
        }

        // Use service role client to bypass RLS for admin operations
        const { createClient: createServiceClient } = await import('@supabase/supabase-js')
        const serviceClient = createServiceClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        )

        // Soft delete - just deactivate
        const { error } = await serviceClient
            .from('templates')
            .update({ is_active: false })
            .eq('id', id)

        if (error) {
            console.error('Template delete error:', error)
            return NextResponse.json({ error: 'Failed to delete template' }, { status: 500 })
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Template delete error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
