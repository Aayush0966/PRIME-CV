'use client'

import React, { useState } from 'react';
import { MoveRight, Wand2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { useCvData } from "@/context/CvDataContext";
import Image from "next/image";
import { getGeminiSuggestions } from '@/lib/utils/geminiClient';


const AboutForm = ({changeMenu }: { changeMenu: (id: number) => void }) => {
  const { cvData, updateCvData } = useCvData();
  const [loading, setLoading] = useState<boolean>(false);
  const [generating, setGenerating] = useState<{about: boolean, philosophy: boolean}>({
    about: false,
    philosophy: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name.includes('profile.')) {
      const field = name.split('.')[1];
      updateCvData({
        profile: {
          ...cvData.profile,
          [field]: value
        }
      });
    } else if (name.includes('contact.')) {
      const field = name.split('.')[1];
      updateCvData({
        contact: {
          ...cvData.contact,
          [field]: value
        }
      });
    }
  };

  const generateWithAI = async (field: 'about' | 'philosophy') => {
    setGenerating(prev => ({ ...prev, [field]: true }));
    
    try {
      const prompt =
        field === 'philosophy'
          ? `Write a brief, two- to three-line first-person statement of my personal philosophy as a ${cvData.profile.jobTitle}. I value efficiency, elegance, collaboration, and user-centric design in my work. I'm motivated by solving problems and creating experiences that make a difference. Capture this in a reflective, memorable quote that conveys my approach to work and life, but avoid using phrases about code being a symphony, brushstrokes on canvas, or elevating human experience.`
          : `Write a brief, first-person professional ${field} for a resume. My name is ${cvData.profile.firstName} ${cvData.profile.lastName}, and I work as a ${cvData.profile.jobTitle}. Use only the information provided, focusing on my expertise and approach to my work in a concise and impactful way. Avoid placeholders or generic phrases like 'mention your skills'—use only specific details available.`;
  
      const data = await getGeminiSuggestions(prompt);
      const generatedText = data?.parts[0]?.text;
  
      if (!generatedText) {
        throw new Error("Received empty response from AI.");
      }
  
      updateCvData({
        profile: {
          ...cvData.profile,
          [field]: generatedText,
        },
      });
  
      toast.success("AI generation successful!", { duration: 3000 });
  
    } catch (error: unknown) {
      let errorMessage = 'Error generating content.';
  
      // Handle different types of errors
      if (error instanceof Error) {
        if (error.message.includes("quota")) {
          errorMessage = "API quota exceeded. Try again later.";
        } else if (error.message.includes("network")) {
          errorMessage = "Network error. Please check your connection.";
        } else if (error.message.includes("response")) {
          errorMessage = "Server error. The AI service responded with an empty result.";
        }
      }
  
      console.error(errorMessage, error);
      toast.error(errorMessage, { duration: 4000 });
  
      // Optionally provide a retry prompt
      toast((t) => (
        <span>
          {errorMessage}
          <button
            onClick={() => {
              toast.dismiss(t.id);
              generateWithAI(field);  // Retry generation
            }}
            className="ml-2 bg-blue-500 text-white px-2 py-1 rounded"
          >
            Retry
          </button>
        </span>
      ));
    } finally {
      setGenerating(prev => ({ ...prev, [field]: false }));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
  
      const formData = new FormData();
      formData.append('image', file);
  
      setLoading(true);
      try {
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });
  
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Network response was not ok: ${errorText}`);
        }
  
        const data = await response.json();
        updateCvData({
          profile: {
            ...cvData.profile,
            imageUrl: data.image
          }
        });
        toast.success("Your profile photo has been updated.", {
          duration: 3000,
        });
      } catch (error) {
        console.error('Error uploading image:', error);
      } finally {
        setLoading(false);
      }
    }
  };
  return (
    <>
    <form className="bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6">
    <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6">
      {/* Left Column */}
      <div className="w-full sm:flex-1 sm:min-w-[280px] space-y-6">
        {/* Profile Image Section */}
        <div className="flex flex-col items-center space-y-4">
          <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-primary">
            {cvData.profile.imageUrl ? (
              <>
                <Image
                  src={cvData.profile.imageUrl}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  width={128}
                  height={128}
                />
              </>
            ) : (
              <div className="w-full h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <span className="text-secondary dark:text-gray-400">No Image</span>
              </div>
            )}
          </div>
          <label
            htmlFor="profile-image"
            className={`px-4 py-2 bg-primary hover:bg-lightAccent text-white rounded-md cursor-pointer transition-colors flex items-center gap-2`}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Uploading...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                Upload Photo
              </>
            )}
            <input
              type="file"
              id="profile-image"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Basic Info Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              First Name
            </label>
            <input
              type="text"
              name="profile.firstName"
              value={cvData.profile.firstName || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              placeholder="John"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Last Name
            </label>
            <input
              type="text"
              name="profile.lastName"
              value={cvData.profile.lastName || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              placeholder="Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Job Title
            </label>
            <input
              type="text"
              name="profile.jobTitle"
              value={cvData.profile.jobTitle || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              placeholder="Software Engineer"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Date of Birth
            </label>
            <input
              type="date"
              name="profile.dateOfBirth"
              value={cvData.profile.dateOfBirth || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Gender
            </label>
            <select
              name="profile.gender"
              value={cvData.profile.gender || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Marital Status
            </label>
            <select
              name="profile.maritalStatus"
              value={cvData.profile.maritalStatus || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            >
              <option value="">Select Status</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Religion
            </label>
            <input
              type="text"
              name="profile.religion"
              value={cvData.profile.religion || ''}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              placeholder="Optional"
            />
          </div>

          <div className="space-y-4 border-t pt-4 mt-4">
            <h3 className="font-medium text-gray-700 dark:text-gray-300">Passport Details (Optional)</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Passport Number
              </label>
              <input
                type="text"
                name="profile.passportNo"
                value={cvData.profile.passportNo || ''}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
                placeholder="Enter passport number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Issue Date
              </label>
              <input
                type="date"
                name="profile.passportIssueDate"
                value={cvData.profile.passportIssueDate || ''}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Expiry Date
              </label>
              <input
                type="date"
                name="profile.passportExpiryDate"
                value={cvData.profile.passportExpiryDate || ''}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="w-full sm:flex-1 sm:min-w-[280px] space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Email
          </label>
          <input
            type="email"
            name="contact.email"
            value={cvData.contact.email || ''}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Phone
          </label>
          <input
            type="tel"
            name="contact.phone"
            value={cvData.contact.phone || ''}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="+1 234 567 890"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Address
          </label>
          <input
            type="text"
            name="contact.address"
            value={cvData.contact.address || ''}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
            placeholder="City, Country"
          />
        </div>
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              About
            </label>
            <button
              type="button"
              onClick={() => generateWithAI('about')}
              className="flex items-center gap-2 px-3 py-1 text-xs sm:text-sm bg-primary hover:bg-primary/80 text-white rounded-md transition-colors w-full sm:w-auto justify-center sm:justify-start"
              disabled={generating.about}
      >
        <Wand2 className="w-3 h-3 sm:w-4 sm:h-4" />
              {generating.about ? 'Generating...' : 'Generate with AI'}
            </button>
          </div>
          <textarea
            name="profile.about"
            rows={4}
            value={cvData.profile.about || ''}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary resize-y min-h-[100px]"
            placeholder="Write a brief professional summary..."
          />
        </div>
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Philosophy
            </label>
            <button
              type="button"
              onClick={() => generateWithAI('philosophy')}
              className="flex items-center gap-2 px-3 py-1 text-sm bg-primary hover:bg-primary/80 text-white rounded-md transition-colors"
              disabled={generating.philosophy}
            >
              <Wand2 className="w-4 h-4" />
              {generating.philosophy ? 'Generating...' : 'Generate with AI'}
            </button>
          </div>
          <textarea
            name="profile.philosophy"
            rows={4}
            value={cvData.profile.philosophy || ''}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary resize-y min-h-[100px]"
            placeholder="Write a brief professional philosophy..."
          />
        </div>
      </div>
    </div>
  </form>
  <div className="flex justify-end pt-4 px-2 sm:px-0">
          <button 
            onClick={() => changeMenu(2)}
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
          >
            <MoveRight className="w-4 h-4 mr-2" />
            Next
          </button>
</div>
  </>
  );
};

export default AboutForm;
