import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// API route to get available templates
export async function GET() {
    try {
        const supabase = await createClient()

        // Fetch active templates
        const { data: templates, error } = await supabase
            .from('templates')
            .select('id, name, category, slug')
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
