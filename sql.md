-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.clinic_applications (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  clinic_name text NOT NULL,
  contact_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  website text NOT NULL,
  social_media text,
  patients_per_month text NOT NULL,
  selected_package text NOT NULL,
  status text DEFAULT 'pending'::text,
  notes text,
  created_at timestamp with time zone DEFAULT now(),
  reviewed_at timestamp with time zone,
  reviewed_by uuid,
  CONSTRAINT clinic_applications_pkey PRIMARY KEY (id),
  CONSTRAINT clinic_applications_reviewed_by_fkey FOREIGN KEY (reviewed_by) REFERENCES auth.users(id)
);
CREATE TABLE public.clinics (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  email text NOT NULL,
  clinic_name text NOT NULL,
  credits integer DEFAULT 50,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  phone text,
  plan text DEFAULT 'starter'::text,
  status text DEFAULT 'active'::text,
  last_active_at timestamp with time zone DEFAULT now(),
  website text,
  logo_url text,
  primary_color text DEFAULT '#2563EB'::text,
  notify_link_viewed boolean DEFAULT true,
  notify_weekly_summary boolean DEFAULT true,
  notify_low_credits boolean DEFAULT true,
  notify_product_updates boolean DEFAULT false,
  CONSTRAINT clinics_pkey PRIMARY KEY (id),
  CONSTRAINT clinics_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id)
);
CREATE TABLE public.links (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  clinic_id uuid NOT NULL,
  unique_code text NOT NULL UNIQUE,
  patient_name text NOT NULL,
  template_id uuid NOT NULL,
  procedure_date date NOT NULL,
  view_count integer DEFAULT 0,
  last_viewed_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  is_active boolean DEFAULT true,
  CONSTRAINT links_pkey PRIMARY KEY (id),
  CONSTRAINT links_clinic_id_fkey FOREIGN KEY (clinic_id) REFERENCES public.clinics(id),
  CONSTRAINT links_template_id_fkey FOREIGN KEY (template_id) REFERENCES public.templates(id)
);
CREATE TABLE public.templates (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  category text NOT NULL,
  duration_days integer NOT NULL,
  content jsonb NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT templates_pkey PRIMARY KEY (id)
);
CREATE TABLE public.transactions (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  clinic_id uuid NOT NULL,
  amount integer NOT NULL,
  credits_purchased integer NOT NULL,
  payment_provider text DEFAULT 'stripe'::text,
  payment_id text,
  status text DEFAULT 'pending'::text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT transactions_pkey PRIMARY KEY (id),
  CONSTRAINT transactions_clinic_id_fkey FOREIGN KEY (clinic_id) REFERENCES public.clinics(id)
);