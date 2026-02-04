import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'

function getServiceClient() {
    return createServiceClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
}

// API route to get templates with clinic-specific overrides merged in
export async function GET() {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Get clinic
        const { data: clinic } = await supabase
            .from('clinics')
            .select('id')
            .eq('user_id', user.id)
            .single()

        if (!clinic) {
            return NextResponse.json({ error: 'Clinic not found' }, { status: 404 })
        }

        const serviceClient = getServiceClient()

        // Fetch global templates and clinic's own templates in parallel
        const [globalResult, clinicResult] = await Promise.all([
            serviceClient
                .from('templates')
                .select('id, slug, name, category, duration_days, is_active, created_at, clinic_id, original_template_id')
                .is('clinic_id', null)
                .eq('is_active', true)
                .order('category')
                .order('name'),
            serviceClient
                .from('templates')
                .select('id, slug, name, category, duration_days, is_active, created_at, clinic_id, original_template_id')
                .eq('clinic_id', clinic.id)
                .eq('is_active', true)
                .order('category')
                .order('name'),
        ])

        const globalTemplates = globalResult.data || []
        const clinicTemplates = clinicResult.data || []

        // Build a map of clinic overrides: original_template_id -> clinic template
        const clinicOverrides = new Map<string, typeof clinicTemplates[0]>()
        const clinicOriginals: typeof clinicTemplates = []

        for (const ct of clinicTemplates) {
            if (ct.original_template_id) {
                clinicOverrides.set(ct.original_template_id, ct)
            } else {
                clinicOriginals.push(ct)
            }
        }

        // Merge: replace global templates with clinic overrides where they exist
        const mergedTemplates = globalTemplates.map(gt => {
            const override = clinicOverrides.get(gt.id)
            if (override) {
                return { ...override, is_customized: true }
            }
            return { ...gt, is_customized: false }
        })

        // Add clinic-original templates (custom templates, not overrides of globals)
        for (const ct of clinicOriginals) {
            mergedTemplates.push({ ...ct, is_customized: true })
        }

        // Get link counts per template for this clinic
        const { data: links } = await supabase
            .from('links')
            .select('template_id')
            .eq('clinic_id', clinic.id)

        // Count usage per template
        const usageCounts: Record<string, number> = {}
        links?.forEach(link => {
            usageCounts[link.template_id] = (usageCounts[link.template_id] || 0) + 1
        })

        // Add usage stats to templates
        const templatesWithStats = mergedTemplates.map(t => ({
            ...t,
            timesSent: usageCounts[t.id] || 0,
        }))

        // Get unique categories
        const categories = [...new Set(mergedTemplates.map(t => t.category))]

        return NextResponse.json({
            templates: templatesWithStats,
            categories: ['All', ...categories],
        })
    } catch (error) {
        console.error('Templates error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
