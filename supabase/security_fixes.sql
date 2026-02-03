-- ============================================
-- SECURITY FIXES MIGRATION
-- Run this in your Supabase SQL Editor
-- ============================================

-- ============================================
-- 1. Fix overly permissive RLS on links table
-- Remove the "OR true" that allows anyone to read ALL links
-- ============================================

-- Drop the existing permissive policy
DROP POLICY IF EXISTS "Clinics can view own links" ON links;

-- Create proper policy: clinics can only view their own links
CREATE POLICY "Clinics can view own links" ON links
  FOR SELECT USING (
    clinic_id IN (SELECT id FROM clinics WHERE user_id = auth.uid())
  );

-- Create a separate policy for public patient view via unique_code
-- This allows the patient page (/p/[code]) to work without auth
-- Note: The increment_link_view function already uses SECURITY DEFINER,
-- so view tracking continues to work.
-- For the patient page server component, we use the service role client
-- so this anon policy is a safety net.

-- ============================================
-- 2. Enable RLS on clinic_applications table
-- ============================================

ALTER TABLE clinic_applications ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert applications (public signup form)
CREATE POLICY "Anyone can submit applications" ON clinic_applications
  FOR INSERT WITH CHECK (true);

-- Only service role (admin API routes) can read/update/delete
-- Regular users have no access to read or modify applications
-- Admin routes use the service role key which bypasses RLS

-- ============================================
-- 3. Add missing database indexes
-- ============================================

CREATE INDEX IF NOT EXISTS idx_links_template_id ON links(template_id);
CREATE INDEX IF NOT EXISTS idx_applications_reviewed_by ON clinic_applications(reviewed_by);

-- ============================================
-- 4. Create atomic credit deduction function
-- Prevents race conditions when creating links
-- ============================================

CREATE OR REPLACE FUNCTION deduct_credit(p_clinic_id UUID)
RETURNS INTEGER AS $$
DECLARE
    remaining INTEGER;
BEGIN
    UPDATE clinics
    SET credits = credits - 1,
        updated_at = NOW()
    WHERE id = p_clinic_id AND credits > 0
    RETURNING credits INTO remaining;

    IF remaining IS NULL THEN
        RAISE EXCEPTION 'Insufficient credits';
    END IF;

    RETURN remaining;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
