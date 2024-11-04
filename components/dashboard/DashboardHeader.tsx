import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { User, ChevronDown } from 'lucide-react';
import { auth, signOut } from '@/auth';
import { getUserFromDb } from '@/lib/dbConnect';

const DashboardHeader = async () => {
  const session = await auth();
  const userData = await getUserFromDb(session?.user?.email ?? '')

  return (
    <header className="border-b border-background/10 bg-background dark:bg-darkBackground shadow-sm dark:shadow-lg">
      <div className="h-14 sm:h-16 md:h-20 px-2 sm:px-4 md:px-6 flex items-center justify-between mx-auto">
        {/* Left side - Made more compact on mobile */}
        <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-5">
          <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-xl">
            <Image 
              src="https://img.icons8.com/external-kmg-design-outline-color-kmg-design/32/external-cv-human-resources-kmg-design-outline-color-kmg-design.png"  
              alt="Logo" 
              width={24}
              height={24}
              className="rounded-full object-contain dark:brightness-0 dark:invert sm:w-7 sm:h-7 md:w-8 md:h-8"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-secondary dark:text-background">Dashboard</h1>
            <p className="text-xs md:text-sm text-secondaryText dark:text-background/70 hidden sm:block">Welcome back, {userData?.name}</p>
          </div>
        </div>

        {/* Right side - Simplified for mobile */}
        <div className="relative group">
          <button className="flex items-center space-x-2 md:space-x-3 px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 hover:bg-secondary/5 dark:hover:bg-secondary/10 rounded-xl transition-colors duration-200">
            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/60 dark:border-primary/40 flex items-center justify-center">
              {session?.user?.image ? (
                <Image 
                  src={session?.user?.image} 
                  alt="Profile" 
                  width={28} 
                  height={28} 
                  className="rounded-full object-contain w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" 
                />
              ) : (
                <User className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary dark:text-primary/90" />
              )}
            </div>
            <div className="flex flex-col text-left mr-1 sm:mr-2 hidden sm:flex">
              <span className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-gray-100 truncate max-w-[100px] sm:max-w-[150px] md:max-w-[200px]">
                {userData?.name}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[100px] sm:max-w-[150px] md:max-w-[200px]">
                {userData?.email}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-300" />
          </button>

          {/* Dropdown Menu - Made more mobile-friendly */}
          <div className="hidden group-hover:block absolute right-0 mt-2 w-48 sm:w-56 md:w-64 bg-background dark:bg-darkBackground rounded-xl shadow-lg border z-50 border-border/10 p-2">
            {/* Show user info in dropdown on mobile */}
            <div className="sm:hidden px-3 py-2">
              <div className="font-semibold truncate">{userData?.name}</div>
              <div className="text-xs text-gray-500 truncate">{userData?.email}</div>
            </div>
            <div className="hidden sm:block text-lg font-semibold px-3 py-2">My Account</div>
            <div className="h-px bg-gray-200 my-2"></div>
            
            <Link href="/settings" className="block">
              <button className="w-full px-3 py-2 hover:bg-blue-50 hover:dark:text-gray-900 rounded-lg text-left">
                <div className="flex flex-col">
                  <span className="font-medium text-sm sm:text-base">Preferences</span>
                  <span className="text-xs text-gray-500 hidden sm:block">Customize your dashboard</span>
                </div>
              </button>
            </Link>
            
            <div className="h-px bg-gray-200 my-2"></div>
            <button 
              onClick={async () => {
                'use server'
                await signOut()
              }} 
              className="w-full px-3 py-2 hover:bg-red-50 text-red-600 rounded-lg text-center"
            >
              <span className="font-medium text-sm sm:text-base">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;