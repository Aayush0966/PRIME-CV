import { buildPresetCv } from './roles';
import type { CvData } from '@/types/CvData';

/** A clearly fictional persona used for marketing previews only. */
export function sampleCv(category = 'developer', specialization = 'frontend', name: [string, string] = ['Alex', 'Rivera']): CvData {
  const cv = buildPresetCv(category, specialization);
  return {
    ...cv,
    profile: { ...cv.profile, firstName: name[0], lastName: name[1] },
    contact: { ...cv.contact, email: 'alex@example.com', linkedin: 'linkedin.com/in/alexrivera', github: category === 'developer' ? 'github.com/alexrivera' : '', portfolio: category === 'designer' ? 'alexrivera.design' : '' },
  };
}
