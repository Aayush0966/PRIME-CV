import React from 'react';
import { Metadata } from 'next';
import { UserProvider } from '@/context/UserContext';
import { CvDataProvider } from '@/context/CvDataContext';
import { SessionProvider } from 'next-auth/react';
import { SidebarProvider } from '@/components/ui/sidebar';

export const metadata: Metadata = {
  title: 'Dashboard | PRIME CV',
  description: 'Dashboard layout for PRIME CV',
};

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="font-poppins">
      <CvDataProvider>
        <SidebarProvider>
          <SessionProvider>
            <UserProvider>
              {children}
            </UserProvider>
          </SessionProvider>
        </SidebarProvider>
      </CvDataProvider>
    </div>
  );
}
