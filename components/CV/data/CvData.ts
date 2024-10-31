export interface CvData {
    profile: {
      firstName: string;
      lastName: string;
      jobTitle: string;
      imageUrl: string;
      about: string;
    };
    contact: {
      phone: string;
      email: string;
      address: string;
    };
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
    skills: string[];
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
  
 const cvData: CvData = {
    profile: {
      firstName: "Michael",
      lastName: "Anderson",
      jobTitle: "Marketing Manager",
      imageUrl: "/avatar/avatar1.jpeg",
      about: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    contact: {
      phone: "+123 456 789",
      email: "mail@mail@domain.com",
      address: "123 Anywhere St, Any City",
    },
    projects: [
      {
        title: "Marketing Analytics Dashboard",
        description: "Developed a comprehensive marketing analytics dashboard to track campaign performance and ROI",
        technologies: ["Google Analytics", "Tableau", "PowerBI"],
        projectUrl: "https://dashboard.example.com",
        githubUrl: "https://github.com/example/dashboard",
        period: "2022 - 2023"
      },
      {
        title: "Social Media Campaign Manager",
        description: "Created an automated tool for scheduling and analyzing social media marketing campaigns",
        technologies: ["Hootsuite", "Buffer", "Python"],
        projectUrl: "https://campaign.example.com", 
        githubUrl: "https://github.com/example/campaign-manager",
        period: "2021 - 2022"
      },
     
    ],
    education: [
      {
        period: "2029 - 2030",
        institution: "WESTERN UNIVERSITY",
        degree: "Master of Business",
      },
      {
        period: "2025 - 2029",
        institution: "EASTERN UNIVERSITY",
        gpa: "3.8/4.0",
      },
    ],
    skills: [
      "Project Management",
      "Public Relations",
      "Teamwork",
      "Leadership",
      "Effective Communication",
      "Critical Thinking",
    ],
    languages: [
      { name: "English", level: "Fluent" },
      { name: "French", level: "Fluent" },
      { name: "German", level: "Basic" },
      { name: "Spanish", level: "Intermediate" },
    ],
    experience: [
      {
        company: "Marketing Studio",
        period: "2020 - PRESENT",
        title: "Marketing Manager & Specialist",
        achievements: [
          "Developed and executed comprehensive marketing strategies",
          "Led a team of marketing professionals",
          "Increased company revenue by 150%",
        ],
      },
      {
        company: "Studio Bluebow",
        period: "2018 - 2019",
        title: "Marketing & Design Specialist",
        achievements: [
          "Developed and executed strong relationships with vendors, agencies",
          "Created marketing materials and presentations",
          "Managed social media content strategy across all marketing channels",
        ],
      },
    ],
    references: [
      {
        name: "Estelle Darcy",
        position: "CEO",
        phone: "+123-456-7890",
        email: "estelle@domain.com",
      },
      {
        name: "Harper Richard",
        position: "Manager",
        phone: "+123-456-7890",
        email: "harper@domain.com",
      },
    ],
  };

  export default cvData;