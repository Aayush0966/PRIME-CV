'use client'

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface TemplateContextType {
  template: number;
  setTemplate: (template: number) => void;
  preview: number;
  setPreview: (preview: number) => void;
}

const TemplateContext = createContext<TemplateContextType | undefined>(undefined);

const getTemplateFromLocalStorage = () => {
  if (typeof window !== 'undefined') {
    const template = localStorage.getItem('template');
    return template ? parseInt(template, 10) : 0;
  }
  return 0;
};

export const TemplateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [template, setTemplate] = useState<number>(0);
  const [preview, setPreview] = useState<number>(0);

  useEffect(() => {
    setTemplate(getTemplateFromLocalStorage());
  }, []);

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

export const useTemplate = () => {
  const context = useContext(TemplateContext);
  if (context === undefined) {
    throw new Error('useTemplate must be used within a TemplateProvider');
  }
  return context;
};
