import type { ComponentType, Ref } from 'react';
import type { CvData } from '@/types/CvData';
import DevelopersCv from './DevelopersCv';
import ProfessionalClassic from './ModernCv';
import MinimalistCv from './MinimalistCv';
import CreativeCv from './CreativeCv';
import ExtraCv from './ExtraCv';
import StackCv from './StackCv';
import StudioCv from './StudioCv';
import ExecutiveCv from './ExecutiveCv';

export type CvTemplateComponent = ComponentType<{ cvData: CvData; ref?: Ref<HTMLDivElement> }>;

/** Indexed by template id (see lib/cv/templates.ts). Index 0 is "no template". */
const cvTemplates: Array<CvTemplateComponent | null> = [
  null,
  DevelopersCv,
  ProfessionalClassic,
  MinimalistCv,
  CreativeCv,
  ExtraCv,
  StackCv,
  StudioCv,
  ExecutiveCv,
] as Array<CvTemplateComponent | null>;

export default cvTemplates;
