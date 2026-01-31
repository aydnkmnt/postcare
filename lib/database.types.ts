export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            clinics: {
                Row: {
                    id: string
                    user_id: string
                    email: string
                    clinic_name: string
                    credits: number
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    email: string
                    clinic_name: string
                    credits?: number
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    email?: string
                    clinic_name?: string
                    credits?: number
                    created_at?: string
                    updated_at?: string
                }
            }
            links: {
                Row: {
                    id: string
                    clinic_id: string
                    unique_code: string
                    patient_name: string
                    template_id: string
                    procedure_date: string
                    view_count: number
                    last_viewed_at: string | null
                    created_at: string
                    is_active: boolean
                }
                Insert: {
                    id?: string
                    clinic_id: string
                    unique_code: string
                    patient_name: string
                    template_id: string
                    procedure_date: string
                    view_count?: number
                    last_viewed_at?: string | null
                    created_at?: string
                    is_active?: boolean
                }
                Update: {
                    id?: string
                    clinic_id?: string
                    unique_code?: string
                    patient_name?: string
                    template_id?: string
                    procedure_date?: string
                    view_count?: number
                    last_viewed_at?: string | null
                    created_at?: string
                    is_active?: boolean
                }
            }
            templates: {
                Row: {
                    id: string
                    slug: string
                    name: string
                    category: string
                    duration_days: number
                    content: Json
                    is_active: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    slug: string
                    name: string
                    category: string
                    duration_days: number
                    content: Json
                    is_active?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    slug?: string
                    name?: string
                    category?: string
                    duration_days?: number
                    content?: Json
                    is_active?: boolean
                    created_at?: string
                }
            }
            transactions: {
                Row: {
                    id: string
                    clinic_id: string
                    amount: number
                    credits_purchased: number
                    payment_provider: string
                    payment_id: string | null
                    status: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    clinic_id: string
                    amount: number
                    credits_purchased: number
                    payment_provider?: string
                    payment_id?: string | null
                    status?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    clinic_id?: string
                    amount?: number
                    credits_purchased?: number
                    payment_provider?: string
                    payment_id?: string | null
                    status?: string
                    created_at?: string
                }
            }
        }
    }
}

// Convenience types
export type Clinic = Database['public']['Tables']['clinics']['Row']
export type Link = Database['public']['Tables']['links']['Row']
export type Template = Database['public']['Tables']['templates']['Row']
export type Transaction = Database['public']['Tables']['transactions']['Row']

// Template content types
export interface TemplateContent {
    overview: string
    timeline: TimelinePhase[]
    dos: string[]
    donts: string[]
    medications: Medication[]
    warnings: Warning[]
    nutrition: NutritionAdvice[]
    checkups: Checkup[]
    faqs: FAQ[]
    emergencyContact: string
}

export interface TimelinePhase {
    dayStart: number
    dayEnd: number
    title: string
    description: string
    instructions: string[]
    isHighlight?: boolean
}

export interface Medication {
    name: string
    dosage: string
    frequency: string
    duration: string
    notes?: string
}

export interface Warning {
    symptom: string
    severity: 'low' | 'medium' | 'high' | 'emergency'
    action: string
}

export interface NutritionAdvice {
    category: string
    recommendations: string[]
    avoid: string[]
}

export interface Checkup {
    day: number
    type: string
    description: string
    mandatory: boolean
}

export interface FAQ {
    question: string
    answer: string
}
