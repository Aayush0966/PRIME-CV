// components/CvBox.tsx
'use client'; // Ensure this component is a client-side component

import React from 'react';
import { useTemplate } from '@/lib/TemplateContext'; // Import the context
import CvTemplate1 from '../CV/CvTemplate1';
import CvTemplate2 from '../CV/CvTemplate2';
import CvTemplate3 from '../CV/CvTemplate3';
import CvTemplate4 from '../CV/CvTemplate4';
import CvTemplate5 from '../CV/CvTemplate5';
import CvTemplate6 from '../CV/CvTemplate6';

const CvBox = () => {
  const { preview } = useTemplate();

  const renderTemplate = () => {
    switch (preview) {
      case 1:
        return <CvTemplate1 />;
      case 2:
        return <CvTemplate2 />;
      case 3:
        return <CvTemplate3 />;
      case 4:
        return <CvTemplate4 />;
      case 5:
        return <CvTemplate5 />;
      case 6:
        return <CvTemplate6 />;
      default:
        return <div>Select a template to preview.</div>; // Default case
    }
  };

  return (
    <div className="p-6 w-full mt-2 bg-white shadow-md h-[calc(100vh-120px)] overflow-auto">
      <h2 className="text-2xl text-darkBackground font-bold mb-4">Your CV</h2>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
        {renderTemplate()} {/* Render the selected template */}
      </div>
    </div>
  );
};

export default CvBox;
