-- Credit Limit Enforcement and Plan Tracking Migration
-- Run each statement separately in Supabase SQL Editor if needed

-- STEP 1: Add last_purchase_plan column
ALTER TABLE public.clinics
ADD COLUMN IF NOT EXISTS last_purchase_plan text;

-- STEP 2: Update trigger to give 0 credits instead of 50
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $func$
BEGIN
    INSERT INTO public.clinics (user_id, email, clinic_name, credits)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data ->> 'clinic_name', 'My Clinic'),
        0
    );
    RETURN NEW;
END;
$func$ LANGUAGE plpgsql SECURITY DEFINER;
