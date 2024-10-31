// lib/UserContext.tsx
'use client'
import { createContext, useContext, ReactNode, useState } from 'react';

interface CvData {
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
  projects: Array<{
    title: string;
    description: string;
    technologies: string[];
    projectUrl: string;
    githubUrl: string;
    period: string;
  }>;
}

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
      firstName: '',
      lastName: '',
      jobTitle: '',
      imageUrl: '',
      about: ''
    },
    contact: {
      email: '',
      phone: '',
      address: ''
    },
    education: [],
    skills: [],
    languages: [],
    experience: [],
    references: [],
    projects: []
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
