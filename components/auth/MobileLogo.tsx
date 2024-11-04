import { FileText } from 'lucide-react';

const MobileLogo = () => (
  <div className="lg:hidden text-center mb-8">
    <div className="flex items-center justify-center space-x-2 mb-4">
      <FileText className="w-8 h-8 text-primary" />
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">FutureResume</h1>
    </div>
    <p className="text-gray-600 dark:text-gray-400">Building tomorrow&apos;s careers, today</p>
  </div>
);

export default MobileLogo; 