-- ============================================
-- POSTCARE DATABASE SCHEMA
-- Run this in your Supabase SQL Editor
-- ============================================

-- 1. CLINICS TABLE
-- Stores clinic accounts linked to Supabase Auth users
CREATE TABLE IF NOT EXISTS clinics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  email TEXT NOT NULL,
  clinic_name TEXT NOT NULL,
  phone TEXT,
  plan TEXT DEFAULT 'starter', -- starter, professional, enterprise
  status TEXT DEFAULT 'active', -- active, expired, suspended
  credits INTEGER DEFAULT 50,
  last_active_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster lookups by user_id
CREATE INDEX IF NOT EXISTS idx_clinics_user_id ON clinics(user_id);

-- 2. TEMPLATES TABLE
-- Stores aftercare instruction templates
CREATE TABLE IF NOT EXISTS templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  duration_days INTEGER NOT NULL,
  content JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for active templates
CREATE INDEX IF NOT EXISTS idx_templates_active ON templates(is_active);

-- 3. LINKS TABLE
-- Stores patient care instruction links
CREATE TABLE IF NOT EXISTS links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID REFERENCES clinics(id) ON DELETE CASCADE NOT NULL,
  unique_code TEXT UNIQUE NOT NULL,
  patient_name TEXT NOT NULL,
  template_id UUID REFERENCES templates(id) NOT NULL,
  procedure_date DATE NOT NULL,
  view_count INTEGER DEFAULT 0,
  last_viewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);

-- Create indexes for faster lookups
CREATE INDEX IF NOT EXISTS idx_links_clinic_id ON links(clinic_id);
CREATE INDEX IF NOT EXISTS idx_links_unique_code ON links(unique_code);
CREATE INDEX IF NOT EXISTS idx_links_created_at ON links(created_at DESC);

-- 4. TRANSACTIONS TABLE
-- Stores payment and credit purchase history
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID REFERENCES clinics(id) ON DELETE CASCADE NOT NULL,
  amount INTEGER NOT NULL,
  credits_purchased INTEGER NOT NULL,
  payment_provider TEXT DEFAULT 'stripe',
  payment_id TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for clinic transactions
CREATE INDEX IF NOT EXISTS idx_transactions_clinic_id ON transactions(clinic_id);

-- 5. CLINIC APPLICATIONS TABLE
-- Stores interest form submissions for manual validation
CREATE TABLE IF NOT EXISTS clinic_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  website TEXT NOT NULL,
  social_media TEXT,
  patients_per_month TEXT NOT NULL,
  selected_package TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, approved, rejected
  notes TEXT, -- admin notes
  created_at TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ,
  reviewed_by UUID REFERENCES auth.users(id)
);

-- Create index for applications
CREATE INDEX IF NOT EXISTS idx_applications_status ON clinic_applications(status);
CREATE INDEX IF NOT EXISTS idx_applications_created_at ON clinic_applications(created_at DESC);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE clinics ENABLE ROW LEVEL SECURITY;
ALTER TABLE links ENABLE ROW LEVEL SECURITY;
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- CLINICS POLICIES
-- Users can only view their own clinic
CREATE POLICY "Users can view own clinic" ON clinics
  FOR SELECT USING (auth.uid() = user_id);

-- Users can update their own clinic
CREATE POLICY "Users can update own clinic" ON clinics
  FOR UPDATE USING (auth.uid() = user_id);

-- Users can insert their own clinic (for signup)
CREATE POLICY "Users can insert own clinic" ON clinics
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- LINKS POLICIES
-- Clinics can view their own links
CREATE POLICY "Clinics can view own links" ON links
  FOR SELECT USING (
    clinic_id IN (SELECT id FROM clinics WHERE user_id = auth.uid())
    OR true -- Allow public access for patient view
  );

-- Clinics can insert links (with credit check done in application)
CREATE POLICY "Clinics can insert own links" ON links
  FOR INSERT WITH CHECK (
    clinic_id IN (SELECT id FROM clinics WHERE user_id = auth.uid())
  );

-- Clinics can update their own links
CREATE POLICY "Clinics can update own links" ON links
  FOR UPDATE USING (
    clinic_id IN (SELECT id FROM clinics WHERE user_id = auth.uid())
  );

-- Clinics can delete their own links
CREATE POLICY "Clinics can delete own links" ON links
  FOR DELETE USING (
    clinic_id IN (SELECT id FROM clinics WHERE user_id = auth.uid())
  );

-- TEMPLATES POLICIES
-- Anyone can read active templates
CREATE POLICY "Anyone can read templates" ON templates
  FOR SELECT USING (is_active = true);

-- TRANSACTIONS POLICIES
-- Clinics can view own transactions
CREATE POLICY "Clinics can view own transactions" ON transactions
  FOR SELECT USING (
    clinic_id IN (SELECT id FROM clinics WHERE user_id = auth.uid())
  );

-- Clinics can insert transactions (for payment initiation)
CREATE POLICY "Clinics can insert transactions" ON transactions
  FOR INSERT WITH CHECK (
    clinic_id IN (SELECT id FROM clinics WHERE user_id = auth.uid())
  );

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to auto-update updated_at on clinics
CREATE TRIGGER update_clinics_updated_at
    BEFORE UPDATE ON clinics
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Function to increment view count (called from patient page)
CREATE OR REPLACE FUNCTION increment_link_view(link_code TEXT)
RETURNS void AS $$
BEGIN
    UPDATE links 
    SET view_count = view_count + 1, 
        last_viewed_at = NOW()
    WHERE unique_code = link_code AND is_active = true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- AUTO-CREATE CLINIC ON SIGNUP
-- This trigger automatically creates a clinic record 
-- when a new user signs up via Supabase Auth
-- ============================================

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.clinics (user_id, email, clinic_name, credits)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'clinic_name', 'My Clinic'),
        50  -- 50 free credits
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger that fires when a new user is created in auth.users
CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================
-- SEED TEMPLATES
-- ============================================

-- 1. BOTOX AFTERCARE TEMPLATE (7 days)
INSERT INTO templates (slug, name, category, duration_days, content) VALUES
('botox-aftercare', 'Botox Aftercare Guide', 'Injectable', 7, '{
  "overview": "This guide will help you through your Botox recovery. Following these instructions carefully will optimize your results and minimize any side effects.",
  "timeline": [
    {
      "dayStart": 0,
      "dayEnd": 0,
      "title": "Day of Treatment",
      "description": "The first few hours are crucial for optimal results.",
      "instructions": [
        "Stay upright for at least 4 hours after treatment",
        "Avoid touching, rubbing, or massaging the treated areas",
        "Do not lie down or bend over for extended periods",
        "Skip intense exercise and physical activity today",
        "Avoid alcohol for 24 hours"
      ],
      "isHighlight": true
    },
    {
      "dayStart": 1,
      "dayEnd": 2,
      "title": "Days 1-2: Initial Recovery",
      "description": "Minor swelling or bruising may appear but will subside.",
      "instructions": [
        "You may notice small bumps at injection sites - these will resolve",
        "Apply a cold compress if needed (not directly on skin)",
        "Continue to avoid strenuous exercise",
        "Sleep on your back if possible",
        "Stay hydrated and eat normally"
      ]
    },
    {
      "dayStart": 3,
      "dayEnd": 5,
      "title": "Days 3-5: Results Emerging",
      "description": "You will start to see the effects of your treatment.",
      "instructions": [
        "Botox begins to take effect - you may notice less movement",
        "Resume normal activities including light exercise",
        "Avoid facial treatments, massages, or facials",
        "Do not use saunas or steam rooms yet",
        "Take photos to track your progress"
      ]
    },
    {
      "dayStart": 6,
      "dayEnd": 7,
      "title": "Days 6-7: Full Effect",
      "description": "Your Botox should now be fully active.",
      "instructions": [
        "Full results are typically visible by day 7-14",
        "Resume all normal activities including facials",
        "If asymmetry persists after 2 weeks, contact your clinic",
        "Schedule a follow-up if recommended"
      ]
    }
  ],
  "dos": [
    "Stay upright for 4 hours after treatment",
    "Drink plenty of water to stay hydrated",
    "Use gentle skincare products",
    "Sleep on your back for the first night",
    "Apply cold compress for any swelling",
    "Take Arnica supplements if recommended",
    "Continue your normal medications (unless advised otherwise)",
    "Contact your clinic if you have concerns"
  ],
  "donts": [
    "Touch, rub, or massage the treated areas for 24 hours",
    "Exercise strenuously for 24-48 hours",
    "Drink alcohol for 24 hours",
    "Take blood-thinning medications (aspirin, ibuprofen) unless prescribed",
    "Lie down or bend over for 4 hours post-treatment",
    "Get facials, chemical peels, or microdermabrasion for 2 weeks",
    "Use saunas, steam rooms, or hot tubs for 48 hours",
    "Wear tight headbands or hats that press on treated areas"
  ],
  "medications": [
    {
      "name": "Arnica Montana",
      "dosage": "3 pellets",
      "frequency": "3 times daily",
      "duration": "3 days",
      "notes": "Helps reduce bruising (optional)"
    },
    {
      "name": "Acetaminophen (Tylenol)",
      "dosage": "500-1000mg",
      "frequency": "As needed for discomfort",
      "duration": "1-2 days",
      "notes": "Avoid aspirin or ibuprofen"
    }
  ],
  "warnings": [
    {
      "symptom": "Mild redness or swelling at injection sites",
      "severity": "low",
      "action": "Normal - will resolve within hours to days"
    },
    {
      "symptom": "Small bruises at injection points",
      "severity": "low",
      "action": "Apply cold compress; will fade within 1-2 weeks"
    },
    {
      "symptom": "Headache after treatment",
      "severity": "medium",
      "action": "Take acetaminophen; contact clinic if severe or persistent"
    },
    {
      "symptom": "Drooping eyelid (ptosis)",
      "severity": "high",
      "action": "Contact your clinic immediately - this is temporary but may need treatment"
    },
    {
      "symptom": "Difficulty breathing, swallowing, or speaking",
      "severity": "emergency",
      "action": "Seek emergency medical care immediately - call 911"
    },
    {
      "symptom": "Signs of allergic reaction (hives, severe swelling)",
      "severity": "emergency",
      "action": "Seek emergency medical care immediately - call 911"
    }
  ],
  "nutrition": [
    {
      "category": "Hydration",
      "recommendations": ["Drink 8+ glasses of water daily", "Herbal teas are great", "Coconut water for electrolytes"],
      "avoid": ["Alcohol for 24-48 hours", "Excessive caffeine", "Very salty foods that cause water retention"]
    },
    {
      "category": "Anti-inflammatory Foods",
      "recommendations": ["Pineapple (contains bromelain)", "Leafy greens", "Berries rich in antioxidants", "Fatty fish like salmon"],
      "avoid": ["Processed foods", "Excessive sugar", "Fried foods"]
    }
  ],
  "checkups": [
    {
      "day": 14,
      "type": "Follow-up Assessment",
      "description": "Optional check to assess results and address asymmetry if needed",
      "mandatory": false
    }
  ],
  "faqs": [
    {
      "question": "When will I see results?",
      "answer": "Most patients start seeing effects within 3-5 days, with full results visible by days 7-14."
    },
    {
      "question": "Can I wear makeup after Botox?",
      "answer": "Yes, you can apply makeup 4-6 hours after treatment, but be gentle and avoid pressing on injection sites."
    },
    {
      "question": "Is it normal to have bumps at injection sites?",
      "answer": "Yes, small bumps may appear immediately after treatment but typically resolve within 30 minutes to a few hours."
    },
    {
      "question": "How long does Botox last?",
      "answer": "Results typically last 3-4 months. Regular treatments may extend duration over time."
    },
    {
      "question": "Can I fly after Botox?",
      "answer": "Yes, flying is safe after Botox. Just stay hydrated during your flight."
    },
    {
      "question": "What if one side looks different than the other?",
      "answer": "Minor asymmetry may occur as Botox takes effect at different rates. Wait until day 14 before assessing. Contact your clinic if asymmetry persists."
    }
  ],
  "emergencyContact": "If you experience difficulty breathing, swallowing, or severe allergic reactions, call 911 immediately. For non-emergency concerns, contact your clinic."
}'::jsonb);

-- 2. DERMAL FILLER AFTERCARE TEMPLATE (14 days)
INSERT INTO templates (slug, name, category, duration_days, content) VALUES
('dermal-filler-aftercare', 'Dermal Filler Aftercare Guide', 'Injectable', 14, '{
  "overview": "Congratulations on your dermal filler treatment! This guide will help you achieve the best results and smooth recovery over the next two weeks.",
  "timeline": [
    {
      "dayStart": 0,
      "dayEnd": 0,
      "title": "Day of Treatment",
      "description": "Swelling is normal and expected. Your lips or treated area may look larger than the final result.",
      "instructions": [
        "Apply ice packs wrapped in cloth for 10 minutes on, 10 minutes off",
        "Avoid touching or massaging the treated area",
        "Do not apply makeup to treated areas for 12 hours",
        "Sleep with your head elevated tonight",
        "Avoid strenuous exercise and alcohol"
      ],
      "isHighlight": true
    },
    {
      "dayStart": 1,
      "dayEnd": 3,
      "title": "Days 1-3: Peak Swelling",
      "description": "Swelling peaks around day 2-3. This is temporary and not your final result.",
      "instructions": [
        "Continue using cold compresses as needed",
        "Stay hydrated - this helps the hyaluronic acid settle",
        "Avoid hot environments (saunas, hot yoga, steam rooms)",
        "Do not massage unless specifically instructed",
        "Sleep on your back with head elevated"
      ]
    },
    {
      "dayStart": 4,
      "dayEnd": 7,
      "title": "Days 4-7: Swelling Subsides",
      "description": "Most swelling resolves. You will start to see your true results.",
      "instructions": [
        "Swelling should be significantly reduced",
        "You may resume light exercise",
        "Can return to normal skincare routine",
        "Avoid dental procedures for another week if possible",
        "Stay hydrated for optimal results"
      ]
    },
    {
      "dayStart": 8,
      "dayEnd": 14,
      "title": "Days 8-14: Final Results",
      "description": "Your filler has fully settled. Enjoy your results!",
      "instructions": [
        "Full integration of filler with natural tissue",
        "Resume all normal activities including intense exercise",
        "Safe to have dental work if needed",
        "Schedule follow-up if you want adjustments",
        "Take photos to document your results"
      ]
    }
  ],
  "dos": [
    "Apply ice packs gently for the first 24-48 hours",
    "Stay well hydrated (water helps hyaluronic acid)",
    "Sleep with head elevated for the first few nights",
    "Use gentle cleansers and skincare",
    "Take Arnica to reduce bruising if recommended",
    "Be patient - swelling takes 7-14 days to fully resolve",
    "Contact your clinic with any concerns",
    "Protect treated areas from sun exposure"
  ],
  "donts": [
    "Massage or manipulate the treated area",
    "Apply makeup to injection sites for 12 hours",
    "Exercise strenuously for 24-48 hours",
    "Drink alcohol for 24 hours",
    "Use saunas, steam rooms, or hot tubs for 2 weeks",
    "Get facials or aggressive skincare treatments for 2 weeks",
    "Have dental procedures for 2 weeks (if lip filler)",
    "Fly for 24-48 hours (cabin pressure can increase swelling)"
  ],
  "medications": [
    {
      "name": "Arnica Montana",
      "dosage": "3 pellets or as directed",
      "frequency": "3 times daily",
      "duration": "5-7 days",
      "notes": "Start 2 days before treatment if possible"
    },
    {
      "name": "Acetaminophen (Tylenol)",
      "dosage": "500-1000mg",
      "frequency": "Every 6 hours as needed",
      "duration": "2-3 days",
      "notes": "Avoid aspirin, ibuprofen, or blood thinners"
    },
    {
      "name": "Antihistamine (Benadryl)",
      "dosage": "25mg",
      "frequency": "At bedtime if needed",
      "duration": "1-2 days",
      "notes": "Helps reduce swelling; may cause drowsiness"
    }
  ],
  "warnings": [
    {
      "symptom": "Significant swelling for 2-3 days",
      "severity": "low",
      "action": "Normal - continue ice therapy and elevation"
    },
    {
      "symptom": "Bruising at injection sites",
      "severity": "low",
      "action": "Normal - will fade in 7-10 days; Arnica helps"
    },
    {
      "symptom": "Lumps or bumps in treated area",
      "severity": "medium",
      "action": "Often resolves as swelling goes down. Contact clinic after day 10 if persists"
    },
    {
      "symptom": "Asymmetry between sides",
      "severity": "medium",
      "action": "Wait until day 14 for final assessment. Swelling may be uneven initially"
    },
    {
      "symptom": "White or blue discoloration of skin",
      "severity": "high",
      "action": "Contact your clinic immediately - this needs urgent assessment"
    },
    {
      "symptom": "Severe pain, vision changes, or stroke symptoms",
      "severity": "emergency",
      "action": "EMERGENCY - Call 911 immediately. Vascular occlusion requires immediate treatment"
    }
  ],
  "nutrition": [
    {
      "category": "Hydration",
      "recommendations": ["Drink 10+ glasses of water daily", "Electrolyte drinks", "Hydrating foods like cucumber and watermelon"],
      "avoid": ["Alcohol for 48 hours", "Excessive sodium", "Caffeine in large amounts"]
    },
    {
      "category": "Healing Foods",
      "recommendations": ["Pineapple and papaya (natural enzymes)", "Vitamin C rich foods", "Omega-3 fatty acids", "Leafy green vegetables"],
      "avoid": ["Blood-thinning foods like garlic, ginger in excess", "Spicy foods (may increase swelling)", "Very hot foods/drinks (for lip filler)"]
    }
  ],
  "checkups": [
    {
      "day": 14,
      "type": "Follow-up Appointment",
      "description": "Assessment of results and touch-up if needed",
      "mandatory": true
    }
  ],
  "faqs": [
    {
      "question": "How swollen will I be?",
      "answer": "Swelling varies by person and area treated. Lips can swell 50-100% larger initially. Most swelling resolves by day 5-7, with subtle swelling until day 14."
    },
    {
      "question": "When can I wear lipstick (for lip filler)?",
      "answer": "Wait at least 12 hours after treatment. After that, apply gently without pressing hard on your lips."
    },
    {
      "question": "Why does my filler feel hard or lumpy?",
      "answer": "Firmness is normal initially as the filler integrates. Most lumps soften within 2 weeks as swelling resolves and the filler settles."
    },
    {
      "question": "How long will my filler last?",
      "answer": "Results typically last 6-18 months depending on the product used, area treated, and individual metabolism."
    },
    {
      "question": "Can I drink through a straw (after lip filler)?",
      "answer": "Avoid straws for the first 24-48 hours as the pursing motion may affect filler placement."
    },
    {
      "question": "What if I do not like my results?",
      "answer": "Hyaluronic acid fillers can be dissolved with hyaluronidase enzyme. Wait 2 weeks to see final results before making decisions."
    }
  ],
  "emergencyContact": "If you experience vision changes, severe pain, white or blue discoloration, or any stroke-like symptoms, seek emergency care immediately. For non-urgent concerns, contact your clinic."
}'::jsonb);

-- 3. RHINOPLASTY AFTERCARE TEMPLATE (30 days)
INSERT INTO templates (slug, name, category, duration_days, content) VALUES
('rhinoplasty-aftercare', 'Rhinoplasty Aftercare Guide', 'Surgical', 30, '{
  "overview": "Your rhinoplasty is a significant procedure. Following these aftercare instructions carefully will help ensure optimal healing and the best possible results. Full recovery takes 12 months, but major healing occurs in the first month.",
  "timeline": [
    {
      "dayStart": 0,
      "dayEnd": 1,
      "title": "Days 0-1: Immediate Post-Surgery",
      "description": "Rest is essential. Swelling and bruising are normal and expected.",
      "instructions": [
        "Keep your head elevated at all times, even while sleeping",
        "Apply cold compresses to cheeks (not directly on nose)",
        "Take prescribed pain medications as directed",
        "Do not blow your nose under any circumstances",
        "Breathe through your mouth if nasal packing is present",
        "Stay hydrated with clear fluids"
      ],
      "isHighlight": true
    },
    {
      "dayStart": 2,
      "dayEnd": 7,
      "title": "Days 2-7: Initial Recovery Week",
      "description": "Bruising peaks around day 3-4. Swelling is significant but normal.",
      "instructions": [
        "Continue sleeping with head elevated (2-3 pillows)",
        "Bruising around eyes is normal and will fade",
        "Take prescribed antibiotics as directed",
        "Avoid any activity that increases blood pressure",
        "Do not wear glasses that rest on your nose",
        "Eat soft foods and avoid excessive chewing",
        "Nasal splint will be removed around day 7"
      ]
    },
    {
      "dayStart": 8,
      "dayEnd": 14,
      "title": "Days 8-14: Splint Removal & Early Healing",
      "description": "Splint is removed. Initial shape is visible but still swollen.",
      "instructions": [
        "After splint removal, nose will look swollen - this is normal",
        "You may gently clean the nose as instructed",
        "Continue to avoid blowing your nose",
        "Light walking is encouraged for circulation",
        "Most people return to work/school by day 10-14",
        "Avoid sun exposure on healing tissue"
      ]
    },
    {
      "dayStart": 15,
      "dayEnd": 21,
      "title": "Days 15-21: Progressive Healing",
      "description": "Swelling begins to reduce noticeably. Energy levels improve.",
      "instructions": [
        "Swelling continues to decrease each day",
        "You may very gently blow your nose if needed",
        "Can resume light exercise (walking, stretching)",
        "Continue protecting nose from any trauma",
        "Tip swelling will take longest to resolve"
      ]
    },
    {
      "dayStart": 22,
      "dayEnd": 30,
      "title": "Days 22-30: One Month Milestone",
      "description": "Most social swelling has resolved. Shape becomes more defined.",
      "instructions": [
        "80% of visible swelling typically resolved by day 30",
        "Can resume moderate exercise (no contact sports)",
        "Glasses can be worn with caution (use tape protection if possible)",
        "Numbness at tip is normal and will gradually resolve",
        "Schedule 1-month follow-up appointment"
      ]
    }
  ],
  "dos": [
    "Keep head elevated at all times for the first 2 weeks",
    "Sleep on your back with 2-3 pillows",
    "Apply cold compresses to cheeks to reduce swelling",
    "Take all medications exactly as prescribed",
    "Eat soft, easy-to-chew foods initially",
    "Stay well hydrated",
    "Wear button-up shirts (avoid pulling over head)",
    "Use saline spray as directed to keep nasal passages moist",
    "Protect your nose from sun exposure",
    "Be patient - final results take 12 months"
  ],
  "donts": [
    "Blow your nose for at least 2-3 weeks",
    "Wear glasses that rest on the bridge of your nose for 4-6 weeks",
    "Engage in strenuous exercise for 3-4 weeks",
    "Play contact sports for 6 weeks minimum",
    "Smoke or use nicotine products (delays healing significantly)",
    "Drink alcohol while on pain medications",
    "Submerge head in water (pools, baths) for 2 weeks",
    "Get excessive sun exposure on healing tissue",
    "Squeeze, pick, or manipulate your nose",
    "Make any judgments about final results for at least 6 months"
  ],
  "medications": [
    {
      "name": "Prescribed Pain Medication",
      "dosage": "As directed by surgeon",
      "frequency": "Every 4-6 hours as needed",
      "duration": "5-7 days typically",
      "notes": "Take with food to prevent nausea"
    },
    {
      "name": "Prescribed Antibiotic",
      "dosage": "As directed by surgeon",
      "frequency": "As prescribed",
      "duration": "7-10 days",
      "notes": "Complete the full course even if feeling better"
    },
    {
      "name": "Saline Nasal Spray",
      "dosage": "2-3 sprays per nostril",
      "frequency": "4-6 times daily",
      "duration": "2-4 weeks",
      "notes": "Keeps nasal passages moist during healing"
    },
    {
      "name": "Arnica Montana",
      "dosage": "As directed",
      "frequency": "3 times daily",
      "duration": "2 weeks",
      "notes": "Helps reduce bruising and swelling"
    },
    {
      "name": "Stool Softener",
      "dosage": "As directed",
      "frequency": "Daily",
      "duration": "While taking pain medications",
      "notes": "Pain medications can cause constipation"
    }
  ],
  "warnings": [
    {
      "symptom": "Black eyes and bruising around eyes",
      "severity": "low",
      "action": "Normal - peaks day 3-4 and fades over 2 weeks"
    },
    {
      "symptom": "Significant swelling making nose look large",
      "severity": "low",
      "action": "Normal - patience is key. Major swelling resolves in 2-4 weeks"
    },
    {
      "symptom": "Numbness at nasal tip",
      "severity": "low",
      "action": "Normal - nerve sensation returns gradually over months"
    },
    {
      "symptom": "Mild nosebleeds or blood-tinged discharge",
      "severity": "medium",
      "action": "Apply gentle pressure. If heavy bleeding persists beyond 20 minutes, contact clinic"
    },
    {
      "symptom": "Fever over 101°F (38.3°C)",
      "severity": "high",
      "action": "Contact your surgeon immediately - may indicate infection"
    },
    {
      "symptom": "Increasing pain, redness, or swelling after initial improvement",
      "severity": "high",
      "action": "Contact your surgeon immediately - may indicate infection or hematoma"
    },
    {
      "symptom": "Heavy uncontrolled bleeding",
      "severity": "emergency",
      "action": "Apply pressure and seek emergency care immediately"
    },
    {
      "symptom": "Difficulty breathing not related to swelling",
      "severity": "emergency",
      "action": "Seek emergency care immediately"
    }
  ],
  "nutrition": [
    {
      "category": "Healing Priorities",
      "recommendations": ["High-protein foods (eggs, fish, chicken, legumes)", "Vitamin C rich foods (citrus, berries, peppers)", "Vitamin A foods (sweet potato, carrots)", "Zinc-rich foods (nuts, seeds, whole grains)"],
      "avoid": ["Very salty foods (increase swelling)", "Alcohol (interacts with medications, delays healing)", "Spicy foods initially", "Very hot foods that create steam near nose"]
    },
    {
      "category": "First Week Foods",
      "recommendations": ["Smoothies and protein shakes", "Soft scrambled eggs", "Yogurt and cottage cheese", "Mashed potatoes and soft vegetables", "Soup (lukewarm, not hot)"],
      "avoid": ["Hard, crunchy foods requiring heavy chewing", "Chewy foods like steak", "Anything requiring wide mouth opening"]
    },
    {
      "category": "Hydration",
      "recommendations": ["8-10 glasses of water daily", "Electrolyte drinks", "Herbal teas (room temperature)", "Fresh fruit juices"],
      "avoid": ["Caffeine in excess", "Alcohol for 2 weeks minimum", "Very hot beverages"]
    }
  ],
  "checkups": [
    {
      "day": 7,
      "type": "Splint Removal",
      "description": "Nasal splint and any external sutures removed. First look at initial results.",
      "mandatory": true
    },
    {
      "day": 14,
      "type": "Two-Week Check",
      "description": "Assessment of healing progress and swelling reduction.",
      "mandatory": true
    },
    {
      "day": 30,
      "type": "One-Month Follow-up",
      "description": "Evaluate healing, discuss return to full activities, address any concerns.",
      "mandatory": true
    }
  ],
  "faqs": [
    {
      "question": "When will I see my final results?",
      "answer": "While major swelling resolves in 2-4 weeks, subtle swelling (especially at the tip) continues to refine for 12 months. You will see progressive improvement throughout the year."
    },
    {
      "question": "Why does my nose look so swollen/big?",
      "answer": "Significant swelling is completely normal after rhinoplasty. Trust the process - your surgeon shaped your nose knowing swelling would occur. Be patient."
    },
    {
      "question": "When can I wear my glasses again?",
      "answer": "Avoid glasses resting on your nose for 4-6 weeks. You can tape glasses to your forehead or use a glasses holder that does not touch the bridge."
    },
    {
      "question": "Why is my nose tip numb?",
      "answer": "Numbness occurs because small nerves are disrupted during surgery. Sensation gradually returns over several months. This is normal."
    },
    {
      "question": "When can I exercise again?",
      "answer": "Light walking: after 1 week. Moderate exercise: after 3-4 weeks. Contact sports: after 6 weeks minimum with surgeon approval."
    },
    {
      "question": "Is it normal for my nose to look asymmetric?",
      "answer": "Yes, uneven swelling is common and can make the nose appear asymmetric. Wait at least 3-6 months before assessing symmetry as swelling resolves unevenly."
    },
    {
      "question": "Can I fly after rhinoplasty?",
      "answer": "Generally safe after 1-2 weeks, but consult your surgeon. Cabin pressure changes can temporarily increase swelling."
    }
  ],
  "emergencyContact": "For heavy uncontrolled bleeding, high fever, severe pain, or breathing difficulties, seek emergency care immediately. For non-urgent concerns, contact your surgeons office."
}'::jsonb);

-- Verify templates were created
SELECT id, slug, name, category, duration_days FROM templates;
