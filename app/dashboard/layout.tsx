import type { Metadata } from 'next';
import { CvProvider } from '@/context/CvContext';

export const metadata: Metadata = {
  title: 'CV editor',
  description: 'Build and export your CV. No account needed.',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <CvProvider>{children}</CvProvider>;
}
