import { CvDataProvider } from '@/context/CvDataContext';
import { UserProvider } from '@/context/UserContext';
import TemplateSelection from '@/components/dashboard/sections/Template/TemplateSelection';

export default function TmplTest() {
  return (
    <CvDataProvider>
      <UserProvider>
        <TemplateSelection />
      </UserProvider>
    </CvDataProvider>
  );
}
