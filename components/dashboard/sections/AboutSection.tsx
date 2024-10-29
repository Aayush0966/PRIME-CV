import { useState } from 'react';

interface AboutFormData {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  profileImage?: string;
}

const AboutSection = () => {
  const [formData, setFormData] = useState<AboutFormData>({
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
  });



  return (
    <div className="p-4 sm:p-6 w-full max-w-4xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
        Personal Information
      </h1>
      <p className="text-sm sm:text-base text-secondary dark:text-gray-400 mb-4 sm:mb-6">
        Let's start with your basic information to create a great first impression.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 bg-background dark:bg-darkBackground p-4 sm:p-8 rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="space-y-4 sm:space-y-6">
          {/* Profile Image Upload */}
          <div className="flex flex-col items-center space-y-3 sm:space-y-4">
            <div className="relative w-24 sm:w-32 h-24 sm:h-32 rounded-full overflow-hidden border-2 border-primary">
              <div className="w-full h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <span className="text-xs sm:text-sm text-secondary dark:text-gray-400">No Image</span>
              </div>
            </div>
            <label
              htmlFor="profile-image"
              className="text-sm px-3 sm:px-4 py-1.5 sm:py-2 bg-primary hover:bg-lightAccent text-white rounded-md cursor-pointer transition-colors"
            >
              Upload Photo
            </label>
          </div>

          {/* Basic Info */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Professional Title
              </label>
              <input
                type="text"
                name="title"
                className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
                placeholder="Software Engineer"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {/* Contact Info */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              placeholder="+1 234 567 890"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Location
            </label>
            <input
              type="text"
              name="location"
              className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              placeholder="City, Country"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Professional Summary
            </label>
            <textarea
              name="bio"
              rows={4}
              className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              placeholder="Write a brief professional summary..."
            />
          </div>
        </div>
      </div>

      <div className="mt-4 sm:mt-6 flex justify-end">
        <button className="w-full sm:w-auto px-4 sm:px-6 py-2 bg-primary text-white rounded-md hover:bg-lightAccent transition-colors dark:bg-primary dark:hover:bg-darkAccent text-sm sm:text-base">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default AboutSection;
