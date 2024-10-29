'use client'

import { useUser } from "@/lib/UserContext";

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
    <div className="p-4 sm:p-6 w-full max-w-4xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
        Personal Information
      </h1>
      <p className="text-sm sm:text-base text-secondary dark:text-gray-400 mb-4 sm:mb-6">
        Let's start with your basic information to create a great first impression.
      </p>

      <form className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 bg-background dark:bg-darkBackground p-4 sm:p-8 rounded-lg border border-gray-200 dark:border-gray-800">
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
                First Name
              </label>
              <input
                type="text"
                name="profile.firstName"
                value={user.profile.firstName}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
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
                className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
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
              name="contact.email"
              value={user.contact.email}
              onChange={handleChange}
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
              name="contact.phone"
              value={user.contact.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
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
              className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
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
              className="w-full px-4 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-background dark:bg-darkBackground text-secondary dark:text-gray-300 focus:ring-2 focus:ring-primary"
              placeholder="Write a brief professional summary..."
            />
          </div>
        </div>
      </form>

      <div className="mt-4 sm:mt-6 flex justify-end">
        <button onClick={() => changeMenu(2)} className="w-full sm:w-auto px-4 sm:px-6 py-2 bg-primary text-white rounded-md hover:bg-lightAccent transition-colors dark:bg-primary dark:hover:bg-darkAccent text-sm sm:text-base">
          Next
        </button>
      </div>
    </div>
  );
};

export default AboutSection;
