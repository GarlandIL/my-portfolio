import type { Transition } from 'framer-motion';

export type SectionId = 'overview' | 'work' | 'craft' | 'contact';

export interface NavSection {
  readonly id: SectionId;
  readonly index: string;
  readonly label: string;
}

export interface Profile {
  readonly name: string;
  readonly shortName: string;
  readonly role: string;
  readonly location: string;
  readonly timezone: string;
  readonly timezoneLabel: string;
  readonly availability: string;
  readonly email: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly github: string;
  readonly linkedin: string;
  readonly resume: string;
}

export type ProjectCategory = 'Full Stack' | 'Frontend' | 'Open Source';
export type ProjectFilter = 'All' | ProjectCategory;

export interface ProjectScreenshot {
  readonly src: string;
  readonly caption: string;
}

export type ProjectMedia =
  | {
      readonly type: 'screenshots';
      readonly items: readonly ProjectScreenshot[];
    }
  | {
      readonly type: 'blueprint';
      readonly route: string;
      readonly modules: readonly string[];
    };

export interface Project {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: ProjectCategory;
  readonly year: string;
  readonly featured: boolean;
  readonly browserLabel: string;
  readonly codeUrl?: string;
  readonly liveUrl?: string;
  readonly liveLabel?: string;
  readonly isPrivateRepo?: boolean;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly media: ProjectMedia;
}

export interface Capability {
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly tools: readonly string[];
}

export interface MotionPreset {
  readonly id: 'snappy' | 'editorial' | 'tactile' | 'reduced';
  readonly label: string;
  readonly note: string;
  readonly transition: Transition;
  readonly code: string;
}

export interface ColorTokenPair {
  readonly id: string;
  readonly label: string;
  readonly fgName: string;
  readonly fg: string;
  readonly bgName: string;
  readonly bg: string;
  readonly sample: string;
}

export type WcagGrade = 'AAA' | 'AA' | 'AA Large';
