'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define the context type
interface TemplateContextType {
  template: number;
  setTemplate: (template: number) => void;
  preview: number;
  setPreview: (preview: number) => void;

}

// Create the context
const TemplateContext = createContext<TemplateContextType | undefined>(undefined);

// Create a provider component
export const TemplateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [template, setTemplate] = useState<number>(0);
  const [preview, setPreview] = useState<number>(0);


  return (
    <TemplateContext.Provider 
      value={{ 
        template, 
        setTemplate, 
        preview, 
        setPreview
      }}
    >
      {children}
    </TemplateContext.Provider>
  );
};

// Custom hook to use the TemplateContext
export const useTemplate = () => {
  const context = useContext(TemplateContext);
  if (context === undefined) {
    throw new Error('useTemplate must be used within a TemplateProvider');
  }
  return context;
};
