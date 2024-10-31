// lib/UserContext.tsx
'use client'
import { createContext, useContext, ReactNode, useState } from 'react';
import { CvData } from '@/components/CV/data/CvData';


interface UserContextType {
  user: CvData; 
  setUser: (user: CvData | ((prev: CvData) => CvData)) => void;
  updateUser: (data: Partial<CvData>) => void;
}

// Create the UserContext
const UserContext = createContext<UserContextType | undefined>(undefined);

// UserProvider component
export function UserProvider({ children }: { children: ReactNode }) {
  const initialUser: CvData = {
    profile: {
      firstName: "Michael",
      lastName: "Anderson",
      jobTitle: "Marketing Manager",
      imageUrl: "/avatar/avatar1.jpeg",
      philosophy: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      about: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    contact: {
      phone: "+123 456 789",
      email: "mail@mail@domain.com",
      address: "123 Anywhere St, Any City",
      linkedin: "https://www.linkedin.com/in/michael-anderson-1234567890",
    },
    awards: [
      {
        title: "Best Marketing Campaign",
        year: "2023"
      }
    ],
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
    softSkills: [
      "Project Management",
      "Public Relations",
      "Teamwork",
      "Leadership",
      "Effective Communication",
      "Critical Thinking",
    ],
    hardSkills: [
      "Google Analytics",
      "Tableau",
      "PowerBI",
      "Hootsuite",
      "Buffer",
      "Python",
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

  // Load initial state from localStorage or use default
  const [user, setUser] = useState<CvData>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cvData');
      return saved ? JSON.parse(saved) : initialUser;
    }
    return initialUser;
  });

  // Update localStorage whenever user state changes
  const updateUser = (data: Partial<CvData>) => {
    setUser(prev => {
      const newState = {
        ...prev,
        ...data
      };
      localStorage.setItem('cvData', JSON.stringify(newState));
      return newState;
    });
  };

  return (
    <UserContext.Provider value={{ user, setUser, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

// Custom hook for using UserContext
export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
