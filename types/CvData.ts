export interface CvData {
  profile: {
    firstName: string;
    lastName: string;
    jobTitle: string;
    /** Remote URL, `/public` path, or a small data URL for locally uploaded photos. */
    imageUrl: string;
    about: string;
    philosophy: string;
    dateOfBirth: string;
    gender: string;
    maritalStatus: string;
    religion: string;
    passportNo?: string;
    passportIssueDate?: string;
    passportExpiryDate?: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    linkedin: string;
    github?: string;
    portfolio?: string;
    website?: string;
  };
  hardSkills: string[];
  softSkills: string[];
  awards: Array<{
    title: string;
    year: string;
  }>;
  certifications?: Array<{
    title: string;
    issuer: string;
    year: string;
  }>;
  projects: {
    title: string;
    description: string;
    technologies: string[];
    projectUrl: string;
    githubUrl: string;
    period: string;
  }[];
  education: Array<{
    period: string;
    institution: string;
    degree?: string;
    gpa?: string;
  }>;
  languages: Array<{
    name: string;
    level: string;
  }>;
  experience: Array<{
    company: string;
    period: string;
    title: string;
    achievements: string[];
  }>;
  references: Array<{
    name: string;
    position: string;
    phone: string;
    email: string;
  }>;
  /** The job being applied for. Shared by CV tailoring and the cover letter. */
  target?: {
    company: string;
    role: string;
    description: string;
  };
  coverLetter?: {
    recipient: string;
    tone: 'professional' | 'warm' | 'direct';
    body: string;
  };
  /** Bookkeeping that never renders on the CV itself. */
  meta?: {
    /** Role category id, e.g. "developer". */
    category?: string;
    /** Specialization id, e.g. "frontend". */
    specialization?: string;
    /** ISO timestamp of the last local edit; used to resolve cloud sync conflicts. */
    updatedAt?: string;
  };
}
