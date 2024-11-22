export interface CvData {
    profile: {
      firstName: string;
      lastName: string;
      jobTitle: string;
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
    };
    hardSkills: string[];
    softSkills: string[];
    awards: Array<{
      title: string;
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
  }
  
