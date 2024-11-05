'use client'

import { User } from 'next-auth';
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  selectedTemplate: number;
  setSelectedTemplate: (template: number) => void;
  preview: number;
  setPreview: (preview: number) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);



export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<number>(0);
  const [preview, setPreview] = useState<number>(0);

  useEffect(() => {
    setSelectedTemplate(getTemplateFromLocalStorage());
  }, []);

  return (
    <UserContext.Provider 
      value={{ 
        user, 
        setUser, 
        selectedTemplate, 
        setSelectedTemplate, 
        preview, 
        setPreview 
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

const getTemplateFromLocalStorage = () => {
  if (typeof window !== 'undefined') {
    const template = localStorage.getItem('template');
    return template ? parseInt(template, 10) : 0;
  }
  return 0;
}; 