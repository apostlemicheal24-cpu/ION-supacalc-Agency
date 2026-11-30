-- ============================================================================
-- ION SupaCalc Structures & Construction Ltd
-- Complete Supabase PostgreSQL Schema, Security Policies & Seed Data
-- ============================================================================
-- Founder: Iwuala Onyedikachukwu Micheal (NnejiAkolam)
-- Company: ION SupaCalc Structures & Construction Ltd
-- Tagline: Engineering Strength. Building Confidence.
-- ============================================================================

-- 1. Enable Required Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 2. TABLES DEFINITIONS
-- ============================================================================

-- A. Company Information Table
CREATE TABLE IF NOT EXISTS public.company_info (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name TEXT NOT NULL DEFAULT 'ION SupaCalc Structures & Construction Ltd',
    tagline TEXT NOT NULL DEFAULT 'Engineering Strength. Building Confidence.',
    hero_headline TEXT NOT NULL DEFAULT 'ION SUPACALC STRUCTURES & CONSTRUCTION LTD',
    hero_supporting TEXT NOT NULL DEFAULT 'Engineering Strength. Building Confidence.',
    hero_description TEXT NOT NULL,
    about_text TEXT NOT NULL,
    vision TEXT NOT NULL,
    mission TEXT NOT NULL,
    core_values JSONB NOT NULL DEFAULT '[]'::jsonb,
    primary_email TEXT NOT NULL DEFAULT 'ionsupacalc@gmail.com',
    secondary_email TEXT DEFAULT 'ionsupacalc24@gmail.com',
    phones TEXT[] NOT NULL DEFAULT ARRAY['08108900413', '08106652840'],
    locations TEXT[] NOT NULL DEFAULT ARRAY['Abuja, Nigeria', 'Bauchi, Nigeria'],
    office_address TEXT NOT NULL DEFAULT 'Opposite MTN Office, Abacha Road, Karu, Abuja.',
    remote_service_notice TEXT DEFAULT 'The company also provides remote engineering and design services across Nigeria and internationally.',
    social_links JSONB NOT NULL DEFAULT '{
        "facebook": "https://www.facebook.com/profile.php?id=61591496314834",
        "instagram": "https://instagram.com/ionsupacalc",
        "whatsapp": "https://wa.me/2348108900413",
        "linkedin": "https://linkedin.com/company/ionsupacalc"
    }'::jsonb,
    copyright_text TEXT NOT NULL DEFAULT '© 2026 ION SupaCalc Structures & Construction Ltd. All Rights Reserved.',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- B. Founder Profile Table
CREATE TABLE IF NOT EXISTS public.founder_profile (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL DEFAULT 'Iwuala Onyedikachukwu Micheal',
    display_name TEXT NOT NULL DEFAULT 'Iwuala Onyedikachukwu Micheal (NnejiAkolam)',
    title TEXT NOT NULL DEFAULT 'Founder | ION SupaCalc Structures & Construction Ltd',
    qualifications TEXT NOT NULL DEFAULT 'B.Eng. Civil Engineering (Structural Engineering Focus)',
    photo_url TEXT,
    biography TEXT NOT NULL,
    credentials TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    interests TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    email TEXT NOT NULL DEFAULT 'ionsupacalc24@gmail.com',
    phone TEXT NOT NULL DEFAULT '08108900413',
    institution TEXT NOT NULL DEFAULT 'Abubakar Tafawa Balewa University, Bauchi',
    membership_status TEXT NOT NULL DEFAULT 'Graduate Member, Nigerian Society of Engineers (GMNSE)',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- C. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    location TEXT NOT NULL,
    short_description TEXT NOT NULL,
    detailed_overview TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('Completed', 'Ongoing', 'Proposed Design', 'Conceptual Design')),
    completion_date TEXT,
    thumbnail TEXT NOT NULL,
    images JSONB NOT NULL DEFAULT '[]'::jsonb,
    scope_of_work TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    engineering_approach TEXT NOT NULL,
    construction_stages TEXT[] DEFAULT ARRAY[]::TEXT[],
    featured BOOLEAN NOT NULL DEFAULT false,
    is_published BOOLEAN NOT NULL DEFAULT true,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- D. Services Table
CREATE TABLE IF NOT EXISTS public.services (
    id TEXT PRIMARY KEY,
    code CHAR(1) NOT NULL,
    title TEXT NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT NOT NULL,
    icon_name TEXT NOT NULL DEFAULT 'Building2',
    features JSONB NOT NULL DEFAULT '[]'::jsonb,
    deliverables JSONB DEFAULT '[]'::jsonb,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- E. Technical Skills Table
CREATE TABLE IF NOT EXISTS public.technical_skills (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Software', 'Engineering Discipline')),
    description TEXT,
    icon TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- F. Contact Enquiries / Quote Requests Table
CREATE TABLE IF NOT EXISTS public.contact_enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    organization TEXT,
    project_category TEXT NOT NULL,
    project_location TEXT NOT NULL,
    project_description TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'pending', 'resolved')),
    internal_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- G. Media Library Table
CREATE TABLE IF NOT EXISTS public.media_library (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('projects', 'founder', 'drawings', 'general')),
    description TEXT,
    file_size TEXT,
    uploaded_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- H. Admin Users Table
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL, -- Defaults to '32Apostle#'
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'superadmin' CHECK (role IN ('superadmin', 'editor')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ============================================================================
-- 3. AUTOMATIC UPDATED_AT TIMESTAMP FUNCTION
-- ============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attach triggers to automatically refresh updated_at
DROP TRIGGER IF EXISTS set_company_info_updated_at ON public.company_info;
CREATE TRIGGER set_company_info_updated_at
BEFORE UPDATE ON public.company_info
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_founder_profile_updated_at ON public.founder_profile;
CREATE TRIGGER set_founder_profile_updated_at
BEFORE UPDATE ON public.founder_profile
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_projects_updated_at ON public.projects;
CREATE TRIGGER set_projects_updated_at
BEFORE UPDATE ON public.projects
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_services_updated_at ON public.services;
CREATE TRIGGER set_services_updated_at
BEFORE UPDATE ON public.services
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================
-- Enable RLS across all tables
ALTER TABLE public.company_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.founder_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technical_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- 4.1 Company Info & Founder: Public can read, authenticated/service role can update
CREATE POLICY "Public can view company info"
    ON public.company_info FOR SELECT
    USING (true);

CREATE POLICY "Authenticated users can update company info"
    ON public.company_info FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Public can view founder profile"
    ON public.founder_profile FOR SELECT
    USING (true);

CREATE POLICY "Authenticated users can update founder profile"
    ON public.founder_profile FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 4.2 Projects: Public can view published projects
CREATE POLICY "Public can view published projects"
    ON public.projects FOR SELECT
    USING (is_published = true);

CREATE POLICY "Authenticated users have full access to projects"
    ON public.projects FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 4.3 Services & Skills: Public can view
CREATE POLICY "Public can view services"
    ON public.services FOR SELECT
    USING (true);

CREATE POLICY "Authenticated users can manage services"
    ON public.services FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Public can view technical skills"
    ON public.technical_skills FOR SELECT
    USING (true);

CREATE POLICY "Authenticated users can manage skills"
    ON public.technical_skills FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 4.4 Contact Enquiries: Public can INSERT quotes and enquiries; Authenticated can SELECT and UPDATE
CREATE POLICY "Anyone can submit quote or inquiry"
    ON public.contact_enquiries FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Authenticated users can view and update enquiries"
    ON public.contact_enquiries FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 4.5 Media Library: Public can view assets
CREATE POLICY "Public can view media items"
    ON public.media_library FOR SELECT
    USING (true);

CREATE POLICY "Authenticated users can manage media items"
    ON public.media_library FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 4.6 Admin Users: Authenticated only
CREATE POLICY "Authenticated users can read admin list"
    ON public.admin_users FOR SELECT
    TO authenticated
    USING (true);

-- ============================================================================
-- 5. SUPABASE STORAGE BUCKET CONFIGURATION
-- ============================================================================
-- Insert public storage bucket for project photos and drawings
INSERT INTO storage.buckets (id, name, public)
VALUES ('project-assets', 'project-assets', true)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS: Public read access for project-assets
CREATE POLICY "Public Access for Project Assets"
ON storage.objects FOR SELECT
USING (bucket_id = 'project-assets');

-- Storage RLS: Authenticated users can upload project assets
CREATE POLICY "Authenticated Users Can Upload Project Assets"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'project-assets');

-- ============================================================================
-- 6. INITIAL SEED DATA
-- ============================================================================

-- Company Info Seed
INSERT INTO public.company_info (
    company_name,
    tagline,
    hero_headline,
    hero_supporting,
    hero_description,
    about_text,
    vision,
    mission,
    core_values,
    primary_email,
    secondary_email,
    phones,
    locations,
    office_address,
    social_links
) VALUES (
    'ION SupaCalc Structures & Construction Ltd',
    'Engineering Strength. Building Confidence.',
    'ION SUPACALC STRUCTURES & CONSTRUCTION LTD',
    'Engineering Strength. Building Confidence.',
    'We deliver engineering-driven construction, structural design, infrastructure development and project management solutions with a commitment to integrity, precision, quality and professional excellence. From building structures to major infrastructure projects, we approach every assignment with technical understanding, intentional planning and a commitment to reliable performance.',
    'ION SupaCalc Structures & Construction Ltd is an engineering and construction-focused company committed to delivering reliable, technically sound and aesthetically considered construction solutions. We combine engineering knowledge, structural design, construction planning and project supervision to support clients throughout different stages of infrastructure and building development. Our approach is founded on integrity, sincerity, technical accuracy, intentional execution and professional responsibility. We believe that every successful construction project begins with proper planning, sound engineering and a commitment to quality.',
    'To become a trusted engineering and construction company recognized for excellence, integrity, innovation and sustainable infrastructure development.',
    'To provide dependable engineering, design and construction solutions through technical competence, professional collaboration and responsible project execution.',
    '[
        {"title": "Integrity", "description": "We uphold honesty, ethical standards, and uncompromising professional responsibility in all interactions."},
        {"title": "Excellence", "description": "We pursue the highest standards of quality and engineering rigor in every assignment we undertake."},
        {"title": "Precision", "description": "We value exact structural calculations, code compliance, and meticulous structural detailing."},
        {"title": "Accountability", "description": "We take complete responsibility for our engineering determinations, deliverables, and site oversight."},
        {"title": "Innovation", "description": "We embrace contemporary structural analysis software, modern construction techniques, and advanced workflows."},
        {"title": "Safety", "description": "We prioritize structural safety, worker protection, and robust design to protect human lives and investments."}
    ]'::jsonb,
    'ionsupacalc@gmail.com',
    'ionsupacalc24@gmail.com',
    ARRAY['08108900413', '08106652840'],
    ARRAY['Abuja, Nigeria', 'Bauchi, Nigeria'],
    'Opposite MTN Office, Abacha Road, Karu, Abuja.',
    '{
        "facebook": "https://www.facebook.com/profile.php?id=61591496314834",
        "instagram": "https://instagram.com/ionsupacalc",
        "whatsapp": "https://wa.me/2348108900413",
        "linkedin": "https://linkedin.com/company/ionsupacalc"
    }'::jsonb
);

-- Founder Profile Seed
INSERT INTO public.founder_profile (
    name,
    display_name,
    title,
    qualifications,
    biography,
    credentials,
    interests,
    email,
    phone,
    institution,
    membership_status
) VALUES (
    'Iwuala Onyedikachukwu Micheal',
    'Iwuala Onyedikachukwu Micheal (NnejiAkolam)',
    'Founder | ION SupaCalc Structures & Construction Ltd',
    'B.Eng. Civil Engineering (Structural Engineering Focus)',
    'Iwuala Onyedikachukwu Micheal is a Civil Engineering graduate of Abubakar Tafawa Balewa University, Bauchi, with an academic focus in Structural Engineering. He is passionate about structural engineering, infrastructure development, construction management and the delivery of technically sound construction projects. His professional interests include structural analysis and design, construction supervision, engineering detailing, project coordination and infrastructure development. Through ION SupaCalc Structures & Construction Ltd, he seeks to promote integrity, technical competence, innovation and professional excellence in the construction industry.',
    ARRAY[
        'B.Eng. Civil Engineering (Abubakar Tafawa Balewa University, Bauchi)',
        'Graduate Member, Nigerian Society of Engineers (GMNSE)',
        'Structural Engineering Specialization & Detailing'
    ],
    ARRAY[
        'Structural Analysis & Advanced Modeling',
        'Reinforced Concrete & Steel Design',
        'Infrastructure & Transportation Facilities',
        'Construction Supervision & Quality Control',
        'Engineering Detailing & Documentation'
    ],
    'ionsupacalc24@gmail.com',
    '08108900413',
    'Abubakar Tafawa Balewa University, Bauchi',
    'Graduate Member, Nigerian Society of Engineers (GMNSE)'
);

-- Services Seed
INSERT INTO public.services (id, code, title, short_description, full_description, icon_name, features, deliverables, display_order)
VALUES
(
    'structural-engineering',
    'A',
    'Structural Engineering',
    'Rigorous structural analysis, modeling, and detailed reinforcement design for buildings, bridges, and complex load-bearing frames.',
    'Our structural engineering practice delivers mathematically sound, code-compliant, and constructible designs. We model and analyze concrete, steel, and composite structures to ensure resilience against static, dynamic, wind, and seismic loadings while optimizing material consumption.',
    'Building2',
    '["Structural analysis and finite element design", "Reinforced concrete design to BS 8110 / Eurocode 2", "Structural steel framework and connection design", "Foundation engineering and soil-structure interaction", "3D Structural computational modelling", "Comprehensive structural detailing and bar bending schedules"]'::jsonb,
    '["Structural calculation reports", "Bar bending schedules (BBS)", "Reinforcement detail drawings", "Structural engineering approval certifications"]'::jsonb,
    1
),
(
    'civil-infrastructure',
    'B',
    'Civil Engineering & Infrastructure',
    'Comprehensive design and development of civil infrastructure including roads, drainage systems, water networks, and site earthworks.',
    'We engineer enduring public and private civil infrastructure projects designed to handle high loads, harsh weather, and long service lives.',
    'Compass',
    '["Highway alignment and pavement layer design", "Hydrologic modeling and stormwater drainage networks", "Geotechnical earthworks and slope stabilization", "Culverts, retaining walls, and retaining structures", "Utility layout and site development engineering"]'::jsonb,
    '["Civil engineering design drawings", "Hydrology and drainage calculation dossiers", "Cut and fill volume earthwork schedules", "Infrastructure specifications and bills of quantities"]'::jsonb,
    2
),
(
    'construction-supervision',
    'C',
    'Construction & Site Supervision',
    'On-site technical oversight, quality control, reinforcement checks, and material testing to ensure absolute compliance with engineering drawings.',
    'Our site supervision team bridges theoretical design and real-world construction. We conduct thorough inspections at every critical stage—reinforcement placement, concrete pours, formwork stability, and structural steel alignments.',
    'HardHat',
    '["Pre-pour reinforcement and formwork inspections", "Slump testing, cube sampling, and compressive strength verifications", "On-site quality assurance audits and non-conformance tracking", "Bar bending and placement conformity checks", "Contractor progress audits and site safety surveillance"]'::jsonb,
    '["Site inspection log reports", "Concrete compressive test certificates", "Daily and weekly construction progress logs", "Structural conformity verification sign-offs"]'::jsonb,
    3
),
(
    'foundation-design',
    'D',
    'Foundation Design & Geotechnical Engineering',
    'Site-specific foundation solutions including pad footings, strip footings, raft foundations, and pile cap designs.',
    'Every resilient structure depends upon proper foundation engineering. We analyze soil reports, bearing capacities, and water table levels to engineer foundation systems that avoid differential settlement and structural distress.',
    'Layers',
    '["Geotechnical soil investigation report interpretation", "Isolated pad, combined footing, and strip footing designs", "Raft (mat) foundation analysis for problematic or low-bearing soils", "Deep foundation design including driven and bored piles", "Foundation setting out coordination and grid verification"]'::jsonb,
    '["Foundation structural calculation dossier", "Foundation layout and setting-out drawings", "Pile schedule and reinforcement details", "Substructure concrete specifications"]'::jsonb,
    4
),
(
    'project-management',
    'E',
    'Project Management & Consultancy',
    'End-to-end construction project coordination, budget control, Bill of Engineering Measurement and Evaluation (BEME), and timeline oversight.',
    'From conception through final handover, we manage project lifecycles to protect capital investments, eliminate unnecessary waste, and ensure timely completion.',
    'Briefcase',
    '["Bill of Engineering Measurement and Evaluation (BEME) preparation", "Material quantification, rate analysis, and cost optimization", "Critical Path Method (CPM) project scheduling and timeline control", "Contractor procurement, evaluation, and contract administration", "Risk identification and risk mitigation management"]'::jsonb,
    '["Detailed Bill of Quantities / BEME document", "Comprehensive project master program (Gantt chart)", "Monthly cost valuation and expenditure reports", "Project closeout and handover documentation"]'::jsonb,
    5
);

-- Admin User Seed (Master Password: 32Apostle#)
INSERT INTO public.admin_users (
    email,
    password_hash,
    name,
    role
) VALUES (
    'apostlemicheal24@gmail.com',
    '32Apostle#',
    'Iwuala Onyedikachukwu Micheal',
    'superadmin'
) ON CONFLICT (email) DO NOTHING;
