'use client'

import { useUser } from "@/lib/UserContext";
import { MoveRight } from "lucide-react";

const AboutSection = ({changeMenu}: {changeMenu: (id: number) => void}) => {
  const { user, updateUser } = useUser();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name.includes('profile.')) {
      const field = name.split('.')[1];
      updateUser({
        profile: {
          ...user.profile,
          [field]: value
        }
      });
    } else if (name.includes('contact.')) {
      const field = name.split('.')[1];
      updateUser({
        contact: {
          ...user.contact,
          [field]: value
        }
      });
    }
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
                  <div className="w-full h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <span className="text-secondary dark:text-gray-400">No Image</span>
                  </div>
                </div>
                <label
                  htmlFor="profile-image"
                  className="px-4 py-2 bg-primary hover:bg-lightAccent text-white rounded-md cursor-pointer transition-colors"
                >
                  Upload Photo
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
                    value={user.profile.firstName}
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
                    value={user.profile.lastName}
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
                    value={user.profile.jobTitle}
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
                  value={user.contact.email}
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
                  value={user.contact.phone}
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
                  value={user.contact.address}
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
                  value={user.profile.about}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary resize-y min-h-[100px]"
                  placeholder="Write a brief professional summary..."
                />
              </div>
            </div>
          </div>
        </form>

        {/* Next Button */}
        <div className="flex justify-end pt-4 px-2 sm:px-0">
        <button 
            onClick={() => changeMenu(5)}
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