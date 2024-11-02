import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { User, ChevronDown } from 'lucide-react';
import { auth, signOut } from '@/auth';
import { getUserFromDb } from '@/lib/dbConnect';


const DashboardHeader = async () => {

   const session = await auth();
   const userData = await getUserFromDb(session?.user?.email ?? '')
   console.log(userData)


  return (
    <header className="border-b border-background/10 bg-background dark:bg-darkBackground shadow-sm dark:shadow-lg">
      <div className="h-16 md:h-20 px-4 md:px-6 flex items-center justify-between mx-auto">
        {/* Left side */}
        <div className="flex items-center space-x-3 md:space-x-5">
          <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl">
            <Image 
              src="https://img.icons8.com/external-kmg-design-outline-color-kmg-design/32/external-cv-human-resources-kmg-design-outline-color-kmg-design.png"  
              alt="Logo" 
              width={28}
              height={28}
              className="rounded-full object-contain dark:brightness-0 dark:invert"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-bold text-secondary dark:text-background">Dashboard</h1>
            <p className="text-xs md:text-sm text-secondaryText dark:text-background/70">Welcome back, {userData?.name}</p>
          </div>
        </div>

        {/* Right side */}
        <div className="relative group">
          <button className="flex items-center space-x-2 md:space-x-3 px-3 md:px-4 py-2 hover:bg-secondary/5 dark:hover:bg-secondary/10 rounded-xl transition-colors duration-200">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/60 dark:border-primary/40 flex items-center justify-center">
            {
              session?.user?.image ? (
                <Image src={session?.user?.image} alt="Profile" width={32} height={32} className="rounded-full object-contain" />
              ) : (
                <User className="w-5 h-5 md:w-6 md:h-6 text-primary dark:text-primary/90" />
              )
            }
            </div>
            <div className="flex flex-col text-left mr-2">
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{userData?.name}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">{userData?.email}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-300" />
          </button>

          {/* Dropdown Menu */}
          <div className="hidden group-hover:block absolute right-0 mt-2 w-56 md:w-64 bg-background dark:bg-darkBackground rounded-xl shadow-lg border z-50 border-border/10 p-2">
            <div className="text-lg font-semibold px-3 py-2">My Account</div>
            <div className="h-px bg-gray-200 my-2"></div>
            <Link href="/settings" >
            <button className="w-full px-3 py-2 hover:bg-blue-50 hover:dark:text-gray-900 rounded-lg text-left">
              <div className="flex flex-col">
                <span className="font-medium">Preferences</span>
                <span className="text-xs text-gray-500">Customize your dashboard</span>
              </div>
            </button>
            </Link>
            
            <div className="h-px bg-gray-200 my-2"></div>
            <button onClick={async () => {
                  'use server'
                 await signOut()
                  }} className="w-full px-3 py-2 hover:bg-red-50 text-red-600 rounded-lg text-center">
              <div className="flex flex-col">
                  <span  className="font-medium">Sign Out</span>
                  
                </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
