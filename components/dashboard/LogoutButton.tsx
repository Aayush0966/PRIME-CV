'use client';

import { logOut } from '@/app/actions/authenticate';

export default function LogoutButton() {

    const handleSignOut = async () => {
        localStorage.removeItem('cvData');
        localStorage.removeItem('template');
        await logOut()
    }

  return (
    <button 
    onClick={handleSignOut}
    className="w-full px-3 py-2 hover:bg-red-50 text-red-600 rounded-lg text-center"
  >
      <span className="font-medium text-sm sm:text-base">Sign Out</span>
    </button>
  )
}