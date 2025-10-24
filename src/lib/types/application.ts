export interface DesktopIcon {
  id: string;
  label: string;
  icon: string;
  programName: string;
  position?: number;
}

export interface StartMenuItem {
  id: string;
  label: string;
  icon: string;
  programName: string;
  section?: 'pinned' | 'programs' | 'system';
  divider?: boolean;
}

export interface Application {
  id: string;
  name: string;
  title: string;
  icon: string;
  component: string;
  defaultSize?: {
    width: number;
    height: number;
  };
  isResizable?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  url?: string;
  tags?: string[];
  date?: string;
}

export interface Resume {
  name: string;
  title: string;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string | 'Present';
  description: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  year: string;
}

export interface ContactInfo {
  name: string;
  email: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  twitter?: string;
}
