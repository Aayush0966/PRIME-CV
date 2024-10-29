'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define the shape of the context value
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
  const [template, setTemplate] = useState<number>(0); // Set a default template
  const [preview, setPreview] = useState<number>(0); // Initialize preview as an empty string

  return (
    <TemplateContext.Provider value={{ template, setTemplate, preview, setPreview }}>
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
