-- ============================================
-- ADD SETTINGS COLUMNS TO CLINICS TABLE
-- Run this in your Supabase SQL Editor
-- ============================================

-- Add website column
ALTER TABLE clinics ADD COLUMN IF NOT EXISTS website TEXT;

-- Add logo URL column
ALTER TABLE clinics ADD COLUMN IF NOT EXISTS logo_url TEXT;

-- Add branding color column
ALTER TABLE clinics ADD COLUMN IF NOT EXISTS primary_color TEXT DEFAULT '#2563EB';

-- Add notification preference columns
ALTER TABLE clinics ADD COLUMN IF NOT EXISTS notify_link_viewed BOOLEAN DEFAULT true;
ALTER TABLE clinics ADD COLUMN IF NOT EXISTS notify_weekly_summary BOOLEAN DEFAULT true;
ALTER TABLE clinics ADD COLUMN IF NOT EXISTS notify_low_credits BOOLEAN DEFAULT true;
ALTER TABLE clinics ADD COLUMN IF NOT EXISTS notify_product_updates BOOLEAN DEFAULT false;

-- ============================================
-- CREATE STORAGE BUCKET FOR CLINIC LOGOS
-- ============================================

-- Create the storage bucket (run this or create via Supabase Dashboard)
INSERT INTO storage.buckets (id, name, public)
VALUES ('clinic-logos', 'clinic-logos', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to logos
CREATE POLICY "Public Access" ON storage.objects
FOR SELECT USING (bucket_id = 'clinic-logos');

-- Allow authenticated users to upload their own logos
CREATE POLICY "Authenticated Upload" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'clinic-logos' 
  AND auth.role() = 'authenticated'
);

-- Allow users to update/delete their own logos
CREATE POLICY "Owner Update" ON storage.objects
FOR UPDATE USING (
  bucket_id = 'clinic-logos' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Owner Delete" ON storage.objects
FOR DELETE USING (
  bucket_id = 'clinic-logos' 
  AND auth.role() = 'authenticated'
);

-- Verify the columns were added
SELECT column_name, data_type, column_default
FROM information_schema.columns 
WHERE table_name = 'clinics'
ORDER BY ordinal_position;
