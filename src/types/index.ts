export type ProjectCategory =
  | 'Residential Buildings'
  | 'Commercial Buildings'
  | 'High-Rise Structures'
  | 'Roads and Highways'
  | 'Bridges'
  | 'Retaining Walls'
  | 'Railway Infrastructure'
  | 'Airport Infrastructure'
  | 'Seaport Infrastructure'
  | 'Industrial and Commercial Facilities'
  | 'Foundation Projects'
  | 'Construction and Site Supervision'
  | 'Structural Design and Analysis';

export type SitePage =
  | 'home'
  | 'about'
  | 'services'
  | 'expertise'
  | 'projects'
  | 'team'
  | 'contact';

export type ProjectStatus = 'Completed' | 'Ongoing' | 'Proposed Design' | 'Conceptual Design';

export interface ProjectImage {
  id: string;
  url: string;
  caption?: string;
  isCover?: boolean;
  type?: 'photo' | 'drawing' | 'model';
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  shortDescription: string;
  detailedOverview: string;
  status: ProjectStatus;
  completionDate?: string;
  thumbnail: string;
  images: ProjectImage[];
  scopeOfWork: string[];
  engineeringApproach: string;
  constructionStages?: string[];
  featured?: boolean;
  isPublished: boolean;
  order?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceItem {
  id: string;
  code: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  features: string[];
  deliverables?: string[];
}

export interface TechnicalSkill {
  id: string;
  name: string;
  category: 'Software' | 'Engineering Discipline';
  description?: string;
  icon?: string;
}

export interface FounderProfile {
  name: string;
  displayName: string;
  title: string;
  qualifications: string;
  photoUrl: string;
  biography: string;
  credentials: string[];
  interests: string[];
  email: string;
  phone: string;
  institution: string;
  membershipStatus: string;
}

export interface CompanyInformation {
  companyName: string;
  tagline: string;
  heroHeadline: string;
  heroSupporting: string;
  heroDescription: string;
  aboutText: string;
  vision: string;
  mission: string;
  coreValues: { title: string; description: string }[];
  primaryEmail: string;
  secondaryEmail?: string;
  phones: string[];
  locations: string[];
  officeAddress: string;
  remoteServiceNotice: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    whatsapp: string;
    linkedin?: string;
  };
  copyrightText: string;
}

export interface ContactEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  organization?: string;
  projectCategory: string;
  projectLocation: string;
  projectDescription: string;
  status: 'new' | 'pending' | 'resolved';
  internalNotes?: string;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  category: 'projects' | 'founder' | 'drawings' | 'general';
  description?: string;
  uploadedAt: string;
  fileSize?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'superadmin' | 'editor';
}
