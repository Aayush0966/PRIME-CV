import { User, GraduationCap, Briefcase, Rocket, Wrench, Award, ScanSearch, LayoutTemplate, type LucideIcon } from 'lucide-react';

export type StepId = 'start' | 'about' | 'experience' | 'projects' | 'education' | 'skills' | 'extras' | 'review';

export const STEPS: Array<{ id: StepId; label: string; icon: LucideIcon }> = [
  { id: 'start', label: 'Role & template', icon: LayoutTemplate },
  { id: 'about', label: 'About you', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: Rocket },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'extras', label: 'Extras', icon: Award },
  { id: 'review', label: 'Review', icon: ScanSearch },
];
