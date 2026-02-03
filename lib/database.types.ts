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
                    phone: string | null
                    plan: string
                    status: string
                    credits: number
                    last_active_at: string
                    created_at: string
                    updated_at: string
                    website: string | null
                    logo_url: string | null
                    primary_color: string | null
                    notify_link_viewed: boolean
                    notify_weekly_summary: boolean
                    notify_low_credits: boolean
                    notify_product_updates: boolean
                }
                Insert: {
                    id?: string
                    user_id: string
                    email: string
                    clinic_name: string
                    phone?: string | null
                    plan?: string
                    status?: string
                    credits?: number
                    last_active_at?: string
                    created_at?: string
                    updated_at?: string
                    website?: string | null
                    logo_url?: string | null
                    primary_color?: string | null
                    notify_link_viewed?: boolean
                    notify_weekly_summary?: boolean
                    notify_low_credits?: boolean
                    notify_product_updates?: boolean
                }
                Update: {
                    id?: string
                    user_id?: string
                    email?: string
                    clinic_name?: string
                    phone?: string | null
                    plan?: string
                    status?: string
                    credits?: number
                    last_active_at?: string
                    created_at?: string
                    updated_at?: string
                    website?: string | null
                    logo_url?: string | null
                    primary_color?: string | null
                    notify_link_viewed?: boolean
                    notify_weekly_summary?: boolean
                    notify_low_credits?: boolean
                    notify_product_updates?: boolean
                }
                Relationships: []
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
                Relationships: [
                    {
                        foreignKeyName: "links_clinic_id_fkey"
                        columns: ["clinic_id"]
                        isOneToOne: false
                        referencedRelation: "clinics"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "links_template_id_fkey"
                        columns: ["template_id"]
                        isOneToOne: false
                        referencedRelation: "templates"
                        referencedColumns: ["id"]
                    }
                ]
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
                Relationships: []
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
                Relationships: [
                    {
                        foreignKeyName: "transactions_clinic_id_fkey"
                        columns: ["clinic_id"]
                        isOneToOne: false
                        referencedRelation: "clinics"
                        referencedColumns: ["id"]
                    }
                ]
            }
            clinic_applications: {
                Row: {
                    id: string
                    clinic_name: string
                    contact_name: string
                    email: string
                    phone: string
                    website: string
                    social_media: string | null
                    patients_per_month: string
                    selected_package: string
                    status: string
                    notes: string | null
                    created_at: string
                    reviewed_at: string | null
                    reviewed_by: string | null
                }
                Insert: {
                    id?: string
                    clinic_name: string
                    contact_name: string
                    email: string
                    phone: string
                    website: string
                    social_media?: string | null
                    patients_per_month: string
                    selected_package: string
                    status?: string
                    notes?: string | null
                    created_at?: string
                    reviewed_at?: string | null
                    reviewed_by?: string | null
                }
                Update: {
                    id?: string
                    clinic_name?: string
                    contact_name?: string
                    email?: string
                    phone?: string
                    website?: string
                    social_media?: string | null
                    patients_per_month?: string
                    selected_package?: string
                    status?: string
                    notes?: string | null
                    created_at?: string
                    reviewed_at?: string | null
                    reviewed_by?: string | null
                }
                Relationships: []
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            increment_link_view: {
                Args: { link_code: string }
                Returns: undefined
            }
            deduct_credit: {
                Args: { p_clinic_id: string }
                Returns: number
            }
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}

// Convenience types
export type Clinic = Database['public']['Tables']['clinics']['Row']
export type Link = Database['public']['Tables']['links']['Row']
export type Template = Database['public']['Tables']['templates']['Row']
export type Transaction = Database['public']['Tables']['transactions']['Row']
export type ClinicApplication = Database['public']['Tables']['clinic_applications']['Row']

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
