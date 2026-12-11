import { User } from "next-auth";
import { updateProfile } from "@/app/actions/profile";
import { redirect } from "next/navigation";
import ProfileImageUpload from './ProfileImageUpload'

export default function ProfileSettings({userData}: {userData: User}) {
  async function handleSubmit(formData: FormData) {    
    const isUpdated = await updateProfile(formData, userData._id);

    if (isUpdated.success === true) {
      redirect('/settings?success=Profile updated successfully!');
    } else {
      console.error('Update failed: profile update returned false.');
      redirect('/settings?error=Failed to update profile.');
    }
  }

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold font-display tracking-tight">
          Profile Settings
        </h2>
        <p className="text-muted-foreground text-lg">
          Manage your personal information and profile settings
        </p>
      </div>

      <form action={handleSubmit} className="space-y-8">
        <div className="p-8 bg-surface/50 rounded-3xl border-2 border-gray-100 dark:border-gray-700 hover:border-primary/50 transition-all duration-300 hover:shadow-md hover:shadow-primary/5">
          <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
              👤
            </span>
            Profile Information
          </h3>

          <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <ProfileImageUpload userData={userData} />
              
              <div className="flex-1 space-y-6 w-full">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">
                    Full Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    defaultValue={userData.name || ''}
                    placeholder="Enter your full name"
                    className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 dark:border-gray-700 bg-surface/50 focus:border-primary dark:focus:border-primary outline-hidden transition-all duration-300 focus:shadow-lg focus:shadow-primary/10"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">
                    Email Address
                  </label>
                  <input
                    name="email"
                    type="email"
                    defaultValue={userData.email || ''}
                    placeholder="Enter your email"
                    className="w-full px-5 py-3.5 rounded-xl border-2 border-gray-100 dark:border-gray-700 bg-surface/50 focus:border-primary dark:focus:border-primary outline-hidden transition-all duration-300 focus:shadow-lg focus:shadow-primary/10"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button 
                type="submit" 
                className="group flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-md hover:shadow-primary/30 font-medium"
              >
                <svg 
                  className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    d="M4.5 12.75l6 6 9-13.5" 
                    strokeWidth="2" 
                    strokeLinecap="round"
                    className="group-hover:stroke-[2.5px]"
                  />
                </svg>
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}