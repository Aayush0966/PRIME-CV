import React from 'react';
import { Metadata } from 'next';
import { UserProvider } from '@/lib/UserContext';
import { CvDataProvider } from '@/lib/CvDataContext';
import { SessionProvider } from 'next-auth/react';
import { SidebarProvider } from '@/components/ui/sidebar';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Dashboard layout for the application',
};

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
      <CvDataProvider>
      <SidebarProvider>
          <SessionProvider>
            <UserProvider>
            {children}
          </UserProvider>
        </SessionProvider>
        </SidebarProvider>
      </CvDataProvider>
  );
}
