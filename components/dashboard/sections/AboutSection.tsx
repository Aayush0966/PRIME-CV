'use client'

import { MoveRight } from "lucide-react";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { useCvData } from "@/lib/CvDataContext";

const AboutSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {
  const {cvData, updateCvData} = useCvData();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setImageFile(file); 
  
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

  const handleRemoveImage = () => {
    updateCvData({
      profile: {
        ...cvData.profile,
        imageUrl: ''
      }
    });
    setImageFile(null);
    toast.success("Profile photo has been removed.", {
      duration: 3000,
    });
  };

  return (
    <div className="w-full min-h-screen p-2 sm:p-4">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Header Section */}
        <div className="space-y-2 px-2 sm:px-0">
          <h1 className="text-2xl font-bold text-primary">
            Personal Information
          </h1>
          <p className="text-secondary dark:text-gray-400">
            Let's start with your basic information to create a great first impression.
          </p>
        </div>

        {/* Main Form */}
        <form className="bg-background dark:bg-darkBackground rounded-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6">
            {/* Left Column */}
            <div className="w-full sm:flex-1 sm:min-w-[280px] space-y-6">
              {/* Profile Image Section */}
              <div className="flex flex-col items-center space-y-4">
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-primary">
                  {cvData.profile.imageUrl ? (
                    <>
                      <img
                        src={cvData.profile.imageUrl}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 flex gap-2">
                        
                        <button
                          onClick={handleRemoveImage}
                          className="bg-red-500 hover:bg-red-600 text-white p-1 rounded"
                          type="button"
                          aria-label="Delete profile image"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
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
                    value={cvData.profile.firstName}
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
                    value={cvData.profile.lastName}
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
                    value={cvData.profile.jobTitle}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
                    placeholder="Software Engineer"
                  />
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
                  value={cvData.contact.email}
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
                  value={cvData.contact.phone}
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
                  value={cvData.contact.address}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
                  placeholder="City, Country"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  About
                </label>
                <textarea
                  name="profile.about"
                  rows={4}
                  value={cvData.profile.about}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary resize-y min-h-[100px]"
                  placeholder="Write a brief professional summary..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Philosophy
                </label>
                <textarea
                  name="profile.philosophy"
                  rows={4}
                  value={cvData.profile.philosophy}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary resize-y min-h-[100px]"
                  placeholder="Write a brief professional philosophy..."
                />
              </div>
            </div>
          </div>
        </form>

        {/* Next Button */}
        <div className="flex justify-end pt-4 px-2 sm:px-0">
          <button 
            onClick={() => changeMenu(2)}
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
          >
            <MoveRight className="w-4 h-4 mr-2" />
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
