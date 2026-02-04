import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'

function getServiceClient() {
    return createServiceClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
}

// API route to get available templates (merged for clinic users)
export async function GET() {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        // If authenticated and has a clinic, return merged list
        if (user) {
            const { data: clinic } = await supabase
                .from('clinics')
                .select('id')
                .eq('user_id', user.id)
                .single()

            if (clinic) {
                const serviceClient = getServiceClient()

                const [globalResult, clinicResult] = await Promise.all([
                    serviceClient
                        .from('templates')
                        .select('id, name, category, slug')
                        .is('clinic_id', null)
                        .eq('is_active', true)
                        .order('category')
                        .order('name'),
                    serviceClient
                        .from('templates')
                        .select('id, name, category, slug, original_template_id')
                        .eq('clinic_id', clinic.id)
                        .eq('is_active', true)
                        .order('category')
                        .order('name'),
                ])

                const globalTemplates = globalResult.data || []
                const clinicTemplates = clinicResult.data || []

                // Build override map
                const overrides = new Map<string, typeof clinicTemplates[0]>()
                const clinicOriginals: typeof clinicTemplates = []

                for (const ct of clinicTemplates) {
                    if (ct.original_template_id) {
                        overrides.set(ct.original_template_id, ct)
                    } else {
                        clinicOriginals.push(ct)
                    }
                }

                // Merge: replace globals with clinic overrides
                const merged = globalTemplates.map(gt => {
                    const override = overrides.get(gt.id)
                    return override
                        ? { id: override.id, name: override.name, category: override.category, slug: override.slug }
                        : gt
                })

                // Add clinic-original templates
                for (const ct of clinicOriginals) {
                    merged.push({ id: ct.id, name: ct.name, category: ct.category, slug: ct.slug })
                }

                return NextResponse.json({ templates: merged })
            }
        }

        // Fallback: show global templates only
        const serviceClient = getServiceClient()
        const { data: templates, error } = await serviceClient
            .from('templates')
            .select('id, name, category, slug')
            .is('clinic_id', null)
            .eq('is_active', true)
            .order('category')
            .order('name')

        if (error) {
            console.error('Templates fetch error:', error)
            return NextResponse.json({ error: 'Failed to fetch templates' }, { status: 500 })
        }

        return NextResponse.json({
            templates: templates || [],
        })
    } catch (error) {
        console.error('Templates error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
