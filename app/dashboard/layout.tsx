import React from 'react';
import { Metadata } from 'next';
import { TemplateProvider } from '@/lib/TemplateContext';
import { UserProvider } from '@/lib/UserContext';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Dashboard layout for the application',
};

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <TemplateProvider>
      <UserProvider>
        {children}
      </UserProvider>
    </TemplateProvider>
  );
}
