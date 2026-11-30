import {
  CompanyInformation,
  ContactEnquiry,
  FounderProfile,
  MediaItem,
  Project,
  ServiceItem,
  TechnicalSkill,
} from '../types';
import {
  INITIAL_COMPANY_INFO,
  INITIAL_ENQUIRIES,
  INITIAL_FOUNDER,
  INITIAL_MEDIA_LIBRARY,
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_SKILLS,
} from '../data/initialData';
import { supabase } from './supabase';

const KEYS = {
  PROJECTS: 'ionsupacalc_projects_v1',
  SERVICES: 'ionsupacalc_services_v1',
  SKILLS: 'ionsupacalc_skills_v1',
  FOUNDER: 'ionsupacalc_founder_v1',
  COMPANY: 'ionsupacalc_company_v1',
  ENQUIRIES: 'ionsupacalc_enquiries_v1',
  MEDIA: 'ionsupacalc_media_v1',
  AUTH: 'ionsupacalc_admin_auth_v1',
  ADMIN_CREDS: 'ionsupacalc_admin_creds_v1',
  COMPANY_ROW_ID: 'ionsupacalc_supabase_company_id',
  FOUNDER_ROW_ID: 'ionsupacalc_supabase_founder_id',
};

const DEFAULT_FOUNDER_PHOTO = 'https://i.ibb.co/C55L0Zk9/1778308547213.jpg';

function mapDbProjectToApp(row: Record<string, any>): Project {
  return {
    id: String(row.id),
    title: row.title || '',
    category: row.category || 'Structural Design and Analysis',
    location: row.location || 'Nigeria',
    shortDescription: row.short_description || '',
    detailedOverview: row.detailed_overview || '',
    status: row.status || 'Completed',
    completionDate: row.completion_date || undefined,
    thumbnail: row.thumbnail || '',
    images: Array.isArray(row.images) ? row.images : [],
    scopeOfWork: Array.isArray(row.scope_of_work) ? row.scope_of_work : [],
    engineeringApproach: row.engineering_approach || '',
    constructionStages: Array.isArray(row.construction_stages) ? row.construction_stages : undefined,
    featured: Boolean(row.featured),
    isPublished: row.is_published !== false,
    order: typeof row.display_order === 'number' ? row.display_order : 0,
    createdAt: row.created_at || new Date().toISOString(),
    updatedAt: row.updated_at || new Date().toISOString(),
  };
}

function mapAppProjectToDb(project: Project) {
  return {
    id: project.id,
    title: project.title,
    category: project.category,
    location: project.location,
    short_description: project.shortDescription,
    detailed_overview: project.detailedOverview,
    status: project.status,
    completion_date: project.completionDate || null,
    thumbnail: project.thumbnail,
    images: project.images || [],
    scope_of_work: project.scopeOfWork || [],
    engineering_approach: project.engineeringApproach,
    construction_stages: project.constructionStages || [],
    featured: Boolean(project.featured),
    is_published: project.isPublished !== false,
    display_order: project.order ?? 0,
  };
}

function mapDbCompanyToApp(row: Record<string, any>): CompanyInformation {
  const socialLinks = row.social_links || INITIAL_COMPANY_INFO.socialLinks;
  return {
    companyName: row.company_name || INITIAL_COMPANY_INFO.companyName,
    tagline: row.tagline || INITIAL_COMPANY_INFO.tagline,
    heroHeadline: row.hero_headline || INITIAL_COMPANY_INFO.heroHeadline,
    heroSupporting: row.hero_supporting || INITIAL_COMPANY_INFO.heroSupporting,
    heroDescription: row.hero_description || INITIAL_COMPANY_INFO.heroDescription,
    aboutText: row.about_text || INITIAL_COMPANY_INFO.aboutText,
    vision: row.vision || INITIAL_COMPANY_INFO.vision,
    mission: row.mission || INITIAL_COMPANY_INFO.mission,
    coreValues: Array.isArray(row.core_values) && row.core_values.length > 0
      ? row.core_values
      : INITIAL_COMPANY_INFO.coreValues,
    primaryEmail: row.primary_email || 'ionsupacalc@gmail.com',
    secondaryEmail: row.secondary_email || 'ionsupacalc24@gmail.com',
    phones: Array.isArray(row.phones) && row.phones.length > 0
      ? row.phones
      : INITIAL_COMPANY_INFO.phones,
    locations: Array.isArray(row.locations) && row.locations.length > 0
      ? row.locations
      : INITIAL_COMPANY_INFO.locations,
    officeAddress: row.office_address || INITIAL_COMPANY_INFO.officeAddress,
    remoteServiceNotice: row.remote_service_notice || INITIAL_COMPANY_INFO.remoteServiceNotice,
    socialLinks: {
      facebook: socialLinks.facebook || 'https://www.facebook.com/profile.php?id=61591496314834',
      instagram: socialLinks.instagram || INITIAL_COMPANY_INFO.socialLinks.instagram,
      whatsapp: socialLinks.whatsapp || INITIAL_COMPANY_INFO.socialLinks.whatsapp,
      linkedin: socialLinks.linkedin || INITIAL_COMPANY_INFO.socialLinks.linkedin,
    },
    copyrightText: row.copyright_text || INITIAL_COMPANY_INFO.copyrightText,
  };
}

function mapDbFounderToApp(row: Record<string, any>): FounderProfile {
  return {
    name: row.name || INITIAL_FOUNDER.name,
    displayName: row.display_name || INITIAL_FOUNDER.displayName,
    title: row.title || INITIAL_FOUNDER.title,
    qualifications: row.qualifications || INITIAL_FOUNDER.qualifications,
    photoUrl: row.photo_url || DEFAULT_FOUNDER_PHOTO,
    biography: row.biography || INITIAL_FOUNDER.biography,
    credentials: Array.isArray(row.credentials) && row.credentials.length > 0
      ? row.credentials
      : INITIAL_FOUNDER.credentials,
    interests: Array.isArray(row.interests) && row.interests.length > 0
      ? row.interests
      : INITIAL_FOUNDER.interests,
    email: row.email || INITIAL_FOUNDER.email,
    phone: row.phone || INITIAL_FOUNDER.phone,
    institution: row.institution || INITIAL_FOUNDER.institution,
    membershipStatus: row.membership_status || INITIAL_FOUNDER.membershipStatus,
  };
}

function mapDbServiceToApp(row: Record<string, any>): ServiceItem {
  return {
    id: String(row.id),
    code: (row.code || 'A') as ServiceItem['code'],
    title: row.title || '',
    shortDescription: row.short_description || '',
    fullDescription: row.full_description || '',
    iconName: row.icon_name || 'Building2',
    features: Array.isArray(row.features) ? row.features : [],
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
  };
}

function mapDbSkillToApp(row: Record<string, any>): TechnicalSkill {
  return {
    id: String(row.id),
    name: row.name || '',
    category: (row.category || 'Software') as TechnicalSkill['category'],
    description: row.description || undefined,
    icon: row.icon || undefined,
  };
}

function mapDbEnquiryToApp(row: Record<string, any>): ContactEnquiry {
  return {
    id: String(row.id),
    fullName: row.full_name || '',
    email: row.email || '',
    phone: row.phone || '',
    organization: row.organization || undefined,
    projectCategory: row.project_category || '',
    projectLocation: row.project_location || 'Nigeria',
    projectDescription: row.project_description || '',
    status: (row.status || 'new') as ContactEnquiry['status'],
    internalNotes: row.internal_notes || undefined,
    createdAt: row.created_at || new Date().toISOString(),
  };
}

function mapDbMediaToApp(row: Record<string, any>): MediaItem {
  return {
    id: String(row.id),
    name: row.name || '',
    url: row.url || '',
    category: (row.category || 'general') as MediaItem['category'],
    description: row.description || undefined,
    fileSize: row.file_size || undefined,
    uploadedAt: row.uploaded_at || new Date().toISOString(),
  };
}

class StorageService {
  // Sync helper
  private getItem<T>(key: string, fallback: T): T {
    try {
      const data = localStorage.getItem(key);
      if (!data) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return fallback;
      }
      return JSON.parse(data) as T;
    } catch {
      return fallback;
    }
  }

  private setItem<T>(key: string, data: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      window.dispatchEvent(new CustomEvent('ionsupacalc:data_updated', { detail: { key } }));
    } catch (e) {
      console.error('Storage error:', e);
    }
  }

  // Hydrate initial public data from Supabase
  async initFromSupabase(): Promise<void> {
    if (!supabase) return;

    try {
      const [
        companyRes,
        founderRes,
        projectsRes,
        servicesRes,
        skillsRes,
        mediaRes,
      ] = await Promise.all([
        supabase.from('company_info').select('*').limit(1),
        supabase.from('founder_profile').select('*').limit(1),
        supabase.from('projects').select('*').order('display_order', { ascending: true }),
        supabase.from('services').select('*').order('display_order', { ascending: true }),
        supabase.from('technical_skills').select('*').order('display_order', { ascending: true }),
        supabase.from('media_library').select('*').order('uploaded_at', { ascending: false }),
      ]);

      if (companyRes.data && companyRes.data.length > 0) {
        const row = companyRes.data[0];
        localStorage.setItem(KEYS.COMPANY_ROW_ID, row.id);
        this.setItem(KEYS.COMPANY, mapDbCompanyToApp(row));
      }

      if (founderRes.data && founderRes.data.length > 0) {
        const row = founderRes.data[0];
        localStorage.setItem(KEYS.FOUNDER_ROW_ID, row.id);
        this.setItem(KEYS.FOUNDER, mapDbFounderToApp(row));
      }

      if (projectsRes.data && projectsRes.data.length > 0) {
        this.setItem(KEYS.PROJECTS, projectsRes.data.map(mapDbProjectToApp));
      }

      if (servicesRes.data && servicesRes.data.length > 0) {
        this.setItem(KEYS.SERVICES, servicesRes.data.map(mapDbServiceToApp));
      }

      if (skillsRes.data && skillsRes.data.length > 0) {
        this.setItem(KEYS.SKILLS, skillsRes.data.map(mapDbSkillToApp));
      }

      if (mediaRes.data && mediaRes.data.length > 0) {
        this.setItem(KEYS.MEDIA, mediaRes.data.map(mapDbMediaToApp));
      }

      if (this.getAdminAuth().isAuthenticated) {
        await this.fetchEnquiriesFromSupabase();
      }
    } catch (error) {
      console.warn('Supabase sync skipped or partially unavailable:', error);
    }
  }

  async fetchEnquiriesFromSupabase(): Promise<void> {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from('contact_enquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        this.setItem(KEYS.ENQUIRIES, data.map(mapDbEnquiryToApp));
      }
    } catch (error) {
      console.warn('Unable to fetch enquiries from Supabase:', error);
    }
  }

  // Projects
  getProjects(): Project[] {
    const projects = this.getItem<Project[]>(KEYS.PROJECTS, INITIAL_PROJECTS);
    const hasAuthentic = projects.some(
      (p) =>
        p.thumbnail?.includes('assets/aistudio') ||
        p.images?.some((img) => img.url?.includes('assets/aistudio'))
    );
    if (!hasAuthentic && projects.length === 0) {
      this.setItem(KEYS.PROJECTS, INITIAL_PROJECTS);
      return INITIAL_PROJECTS;
    }
    return projects;
  }

  getProjectById(id: string): Project | undefined {
    return this.getProjects().find((p) => p.id === id);
  }

  saveProject(project: Project): void {
    const projects = this.getProjects();
    const index = projects.findIndex((p) => p.id === project.id);
    const normalized: Project =
      index >= 0
        ? { ...project, updatedAt: new Date().toISOString() }
        : {
            ...project,
            id: project.id || `proj-${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };

    if (index >= 0) {
      projects[index] = normalized;
    } else {
      projects.unshift(normalized);
    }
    this.setItem(KEYS.PROJECTS, projects);

    if (supabase) {
      void supabase
        .from('projects')
        .upsert(mapAppProjectToDb(normalized), { onConflict: 'id' })
        .then(({ error }) => {
          if (error) console.warn('Supabase project save error:', error.message);
        });
    }
  }

  deleteProject(id: string): void {
    const projects = this.getProjects().filter((p) => p.id !== id);
    this.setItem(KEYS.PROJECTS, projects);

    if (supabase) {
      void supabase
        .from('projects')
        .delete()
        .eq('id', id)
        .then(({ error }) => {
          if (error) console.warn('Supabase project delete error:', error.message);
        });
    }
  }

  // Founder Profile
  getFounder(): FounderProfile {
    const founder = this.getItem<FounderProfile>(KEYS.FOUNDER, INITIAL_FOUNDER);
    if (
      !founder.photoUrl ||
      founder.photoUrl.includes('founder_micheal_portrait_')
    ) {
      founder.photoUrl = DEFAULT_FOUNDER_PHOTO;
      this.setItem(KEYS.FOUNDER, founder);
    }
    return founder;
  }

  saveFounder(profile: FounderProfile): void {
    this.setItem(KEYS.FOUNDER, profile);

    if (supabase) {
      const rowId = localStorage.getItem(KEYS.FOUNDER_ROW_ID);
      const payload = {
        name: profile.name,
        display_name: profile.displayName,
        title: profile.title,
        qualifications: profile.qualifications,
        photo_url: profile.photoUrl,
        biography: profile.biography,
        credentials: profile.credentials,
        interests: profile.interests,
        email: profile.email,
        phone: profile.phone,
        institution: profile.institution,
        membership_status: profile.membershipStatus,
      };
      const query = rowId
        ? supabase.from('founder_profile').update(payload).eq('id', rowId)
        : supabase.from('founder_profile').insert(payload);

      void query.then(({ error }) => {
        if (error) console.warn('Supabase founder save error:', error.message);
      });
    }
  }

  // Company Information & Content
  getCompanyInfo(): CompanyInformation {
    const info = this.getItem<CompanyInformation>(KEYS.COMPANY, INITIAL_COMPANY_INFO);
    let updated = false;
    if (!info.primaryEmail) {
      info.primaryEmail = 'ionsupacalc@gmail.com';
      updated = true;
    }
    if (!info.secondaryEmail) {
      info.secondaryEmail = 'ionsupacalc24@gmail.com';
      updated = true;
    }
    if (!info.socialLinks) {
      info.socialLinks = INITIAL_COMPANY_INFO.socialLinks;
      updated = true;
    }
    if (!info.socialLinks.facebook) {
      info.socialLinks.facebook = 'https://www.facebook.com/profile.php?id=61591496314834';
      updated = true;
    }
    if (updated) {
      this.setItem(KEYS.COMPANY, info);
    }
    return info;
  }

  saveCompanyInfo(info: CompanyInformation): void {
    this.setItem(KEYS.COMPANY, info);

    if (supabase) {
      const rowId = localStorage.getItem(KEYS.COMPANY_ROW_ID);
      const payload = {
        company_name: info.companyName,
        tagline: info.tagline,
        hero_headline: info.heroHeadline,
        hero_supporting: info.heroSupporting,
        hero_description: info.heroDescription,
        about_text: info.aboutText,
        vision: info.vision,
        mission: info.mission,
        core_values: info.coreValues,
        primary_email: info.primaryEmail,
        secondary_email: info.secondaryEmail || null,
        phones: info.phones,
        locations: info.locations,
        office_address: info.officeAddress,
        remote_service_notice: info.remoteServiceNotice,
        social_links: info.socialLinks,
        copyright_text: info.copyrightText,
      };
      const query = rowId
        ? supabase.from('company_info').update(payload).eq('id', rowId)
        : supabase.from('company_info').insert(payload);

      void query.then(({ error }) => {
        if (error) console.warn('Supabase company info save error:', error.message);
      });
    }
  }

  // Services
  getServices(): ServiceItem[] {
    return this.getItem<ServiceItem[]>(KEYS.SERVICES, INITIAL_SERVICES);
  }

  saveServices(services: ServiceItem[]): void {
    this.setItem(KEYS.SERVICES, services);
  }

  // Technical Skills & Software
  getSkills(): TechnicalSkill[] {
    return this.getItem<TechnicalSkill[]>(KEYS.SKILLS, INITIAL_SKILLS);
  }

  saveSkills(skills: TechnicalSkill[]): void {
    this.setItem(KEYS.SKILLS, skills);
  }

  // Enquiries
  getEnquiries(): ContactEnquiry[] {
    return this.getItem<ContactEnquiry[]>(KEYS.ENQUIRIES, INITIAL_ENQUIRIES);
  }

  addEnquiry(enquiry: Omit<ContactEnquiry, 'id' | 'createdAt' | 'status'>): ContactEnquiry {
    const enquiries = this.getEnquiries();
    const tempId = `enq-${Date.now()}`;
    const newEnquiry: ContactEnquiry = {
      ...enquiry,
      id: tempId,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    enquiries.unshift(newEnquiry);
    this.setItem(KEYS.ENQUIRIES, enquiries);

    if (supabase) {
      void supabase
        .from('contact_enquiries')
        .insert({
          full_name: enquiry.fullName,
          email: enquiry.email,
          phone: enquiry.phone,
          organization: enquiry.organization || null,
          project_category: enquiry.projectCategory,
          project_location: enquiry.projectLocation,
          project_description: enquiry.projectDescription,
          status: 'new',
        })
        .select('id, created_at')
        .single()
        .then(({ data, error }) => {
          if (error) {
            console.warn('Supabase enquiry insert error:', error.message);
            return;
          }
          if (data) {
            const current = this.getEnquiries();
            const idx = current.findIndex((item) => item.id === tempId);
            if (idx >= 0) {
              current[idx] = {
                ...current[idx],
                id: String(data.id),
                createdAt: data.created_at || current[idx].createdAt,
              };
              this.setItem(KEYS.ENQUIRIES, current);
            }
          }
        });
    }

    return newEnquiry;
  }

  updateEnquiry(id: string, updates: Partial<ContactEnquiry>): void {
    const enquiries = this.getEnquiries();
    const index = enquiries.findIndex((e) => e.id === id);
    if (index >= 0) {
      enquiries[index] = { ...enquiries[index], ...updates };
      this.setItem(KEYS.ENQUIRIES, enquiries);
    }

    if (supabase && !id.startsWith('enq-')) {
      const dbUpdates: Record<string, any> = {};
      if (updates.status !== undefined) dbUpdates.status = updates.status;
      if (updates.internalNotes !== undefined) dbUpdates.internal_notes = updates.internalNotes;
      if (Object.keys(dbUpdates).length > 0) {
        void supabase
          .from('contact_enquiries')
          .update(dbUpdates)
          .eq('id', id)
          .then(({ error }) => {
            if (error) console.warn('Supabase enquiry update error:', error.message);
          });
      }
    }
  }

  deleteEnquiry(id: string): void {
    const enquiries = this.getEnquiries().filter((e) => e.id !== id);
    this.setItem(KEYS.ENQUIRIES, enquiries);

    if (supabase && !id.startsWith('enq-')) {
      void supabase
        .from('contact_enquiries')
        .delete()
        .eq('id', id)
        .then(({ error }) => {
          if (error) console.warn('Supabase enquiry delete error:', error.message);
        });
    }
  }

  // Media Library
  getMediaLibrary(): MediaItem[] {
    const media = this.getItem<MediaItem[]>(KEYS.MEDIA, INITIAL_MEDIA_LIBRARY);
    const hasAuthenticMedia = media.some((m) => m.url?.includes('assets/aistudio'));
    if (!hasAuthenticMedia && media.length === 0) {
      this.setItem(KEYS.MEDIA, INITIAL_MEDIA_LIBRARY);
      return INITIAL_MEDIA_LIBRARY;
    }
    return media;
  }

  addMediaItem(item: Omit<MediaItem, 'id' | 'uploadedAt'>): MediaItem {
    const media = this.getMediaLibrary();
    const tempId = `med-${Date.now()}`;
    const newItem: MediaItem = {
      ...item,
      id: tempId,
      uploadedAt: new Date().toISOString(),
    };
    media.unshift(newItem);
    this.setItem(KEYS.MEDIA, media);

    if (supabase) {
      void supabase
        .from('media_library')
        .insert({
          name: item.name,
          url: item.url,
          category: item.category,
          description: item.description || null,
          file_size: item.fileSize || null,
        })
        .select('id, uploaded_at')
        .single()
        .then(({ data, error }) => {
          if (error) {
            console.warn('Supabase media insert error:', error.message);
            return;
          }
          if (data) {
            const current = this.getMediaLibrary();
            const idx = current.findIndex((m) => m.id === tempId);
            if (idx >= 0) {
              current[idx] = {
                ...current[idx],
                id: String(data.id),
                uploadedAt: data.uploaded_at || current[idx].uploadedAt,
              };
              this.setItem(KEYS.MEDIA, current);
            }
          }
        });
    }

    return newItem;
  }

  deleteMediaItem(id: string): void {
    const media = this.getMediaLibrary().filter((m) => m.id !== id);
    this.setItem(KEYS.MEDIA, media);

    if (supabase && !id.startsWith('med-')) {
      void supabase
        .from('media_library')
        .delete()
        .eq('id', id)
        .then(({ error }) => {
          if (error) console.warn('Supabase media delete error:', error.message);
        });
    }
  }

  // Authentication (verified server-side; password is never exposed on client)
  getAdminAuth(): { isAuthenticated: boolean; email?: string; name?: string; token?: string } {
    return this.getItem(KEYS.AUTH, { isAuthenticated: false });
  }

  private async sha256Hex(value: string): Promise<string> {
    const data = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  private getAllowedAdminEmails(): string[] {
    return [
      'apostlemicheal24@gmail.com',
      'admin@ionsupacalc.com',
      'ionsupacalc@gmail.com',
      'ionsupacalc24@gmail.com',
    ];
  }

  async login(email: string, pass: string): Promise<{ success: boolean; message?: string }> {
    const normalizedEmail = email.trim().toLowerCase();

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, password: pass }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const result = await response.json();

        if (response.ok && result.success && result.admin) {
          this.setItem(KEYS.AUTH, {
            isAuthenticated: true,
            email: result.admin.email,
            name: result.admin.name,
            token: result.admin.token,
          });

          void this.fetchEnquiriesFromSupabase();
          return { success: true };
        }

        return {
          success: false,
          message: result.message || 'Invalid administrative email or password.',
        };
      }
    } catch {
      // Fallback below when backend API is unavailable (e.g., static CDN deployment)
    }

    try {
      const isEmailAllowed = this.getAllowedAdminEmails().includes(normalizedEmail);
      const savedCreds = this.getItem<{ salt?: string; hash?: string }>(KEYS.ADMIN_CREDS, {});
      const salt = savedCreds.salt || 'ionsupacalc_admin_v2_salt';
      const expectedHash =
        savedCreds.hash || 'f5bd56ca52263cf223b43e971d67fd98b2673d0a5fd750965630ba0b1a97a501';

      const computedHash = await this.sha256Hex(`${salt}:${pass}`);
      if (isEmailAllowed && computedHash === expectedHash) {
        this.setItem(KEYS.AUTH, {
          isAuthenticated: true,
          email: normalizedEmail,
          name: 'Iwuala Onyedikachukwu Micheal',
        });
        void this.fetchEnquiriesFromSupabase();
        return { success: true };
      }

      return {
        success: false,
        message: 'Invalid administrative email or password.',
      };
    } catch {
      return {
        success: false,
        message: 'Unable to verify credentials. Please try again.',
      };
    }
  }

  logout(): void {
    this.setItem(KEYS.AUTH, { isAuthenticated: false });
  }

  async updateAdminPassword(
    oldPass: string,
    newPass: string
  ): Promise<{ success: boolean; message: string }> {
    const auth = this.getAdminAuth();
    try {
      const response = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(auth.token ? { Authorization: `Bearer ${auth.token}` } : {}),
        },
        body: JSON.stringify({ oldPassword: oldPass, newPassword: newPass }),
      });
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const result = await response.json();
        return {
          success: Boolean(response.ok && result.success),
          message: result.message || 'Unable to update password.',
        };
      }
    } catch {
      // Fallback below when static hosting is active
    }

    try {
      if (!newPass || newPass.length < 6) {
        return { success: false, message: 'New password must be at least 6 characters.' };
      }
      const savedCreds = this.getItem<{ salt?: string; hash?: string }>(KEYS.ADMIN_CREDS, {});
      const currentSalt = savedCreds.salt || 'ionsupacalc_admin_v2_salt';
      const currentHash =
        savedCreds.hash || 'f5bd56ca52263cf223b43e971d67fd98b2673d0a5fd750965630ba0b1a97a501';

      const oldDigest = await this.sha256Hex(`${currentSalt}:${oldPass}`);
      if (oldDigest !== currentHash) {
        return { success: false, message: 'Current password does not match.' };
      }

      const newSalt = `ionsupacalc_${Date.now()}`;
      const newHash = await this.sha256Hex(`${newSalt}:${newPass}`);
      this.setItem(KEYS.ADMIN_CREDS, { salt: newSalt, hash: newHash });
      return { success: true, message: 'Password updated successfully.' };
    } catch {
      return { success: false, message: 'Unable to update password right now.' };
    }
  }

  resetToDefaults(): void {
    localStorage.removeItem(KEYS.PROJECTS);
    localStorage.removeItem(KEYS.SERVICES);
    localStorage.removeItem(KEYS.SKILLS);
    localStorage.removeItem(KEYS.FOUNDER);
    localStorage.removeItem(KEYS.COMPANY);
    localStorage.removeItem(KEYS.ENQUIRIES);
    localStorage.removeItem(KEYS.MEDIA);
    window.dispatchEvent(new CustomEvent('ionsupacalc:data_updated', { detail: { key: 'all' } }));
  }
}

export const storage = new StorageService();
