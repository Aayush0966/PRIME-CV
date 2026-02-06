'use client'
import { createContext, useContext, ReactNode, useState, useCallback } from 'react';
import { CvData } from '@/types/CvData';
import debounce from 'lodash/debounce';
import { initialCvData } from './initialData';

interface CvDataContextType {
  cvData: CvData;
  setCvData: (cvData: CvData | ((prev: CvData) => CvData)) => void;
  updateCvData: (data: Partial<CvData>) => void;
  loadCvData: () => Promise<void>; // New function to load data
}

// Create the CvDataContext
const CvDataContext = createContext<CvDataContextType | undefined>(undefined);

export function CvDataProvider({ children }: { children: ReactNode }) {
  const [cvData, setCvData] = useState<CvData>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cvData');
      return saved ? JSON.parse(saved) : initialCvData;
    }
    return initialCvData;
  });

  // Function to save cvData to the database
  const saveCvDataToDB = async (data: CvData) => {
    try {
      const response = await fetch('/api/cvData', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ cvData: data }),
      });
      if (!response.ok) {
        throw new Error('Failed to save data');
      }
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  // Create the debounced function once
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSaveCvDataToDB = useCallback(
    debounce((data: CvData) => saveCvDataToDB(data), 1 * 60 * 1000),
    []
  );

  const updateCvData = (data: Partial<CvData>) => {
    setCvData(prev => {
      const newState = { ...prev, ...data };
      localStorage.setItem('cvData', JSON.stringify(newState));
      debouncedSaveCvDataToDB(newState);
      return newState;
    });
  };

  // Fetch user cvData from the database after login
  const loadCvData = async () => {
    try {
      const response = await fetch('/api/cvData'); // Assuming this fetches the logged-in user's cvData
      if (response.ok) {
        const resData = await response.json();
        const cvData = resData?.cvData?.data;
        setCvData(cvData);
        localStorage.setItem('cvData', JSON.stringify(cvData));
      } else {
        console.log('user has no cvData');
      }
    } catch (error) {
      console.log('Error fetching cvData:', error);
    }
  };

  return (
    <CvDataContext.Provider value={{ cvData, setCvData, updateCvData, loadCvData }}>
      {children}
    </CvDataContext.Provider>
  );
}

// Custom hook for using CvDataContext
export function useCvData() {
  const context = useContext(CvDataContext);
  if (context === undefined) {
    throw new Error('useCvData must be used within a CvDataProvider');
  }
  return context;
}
