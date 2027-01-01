/**
 * Mirrors the API contract in `api/src/lib/portfolio.ts`. Keep the two in sync.
 */

export type ProjectStatus = 'live' | 'in-progress' | 'placeholder';

export interface Link {
  label: string;
  url: string;
}

export interface ProjectMilestone {
  period: string;
  title: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  description: string[];
  year: number | null;
  role: string;
  frontend: string | null;
  backend: string | null;
  tags: string[];
  links: Link[];
  status: ProjectStatus;
  milestones: ProjectMilestone[];
  ongoing: boolean;
}

/** Kept unnamed: never the product's or the client's name. */
export interface ClientProject {
  title: string;
  period: string;
  contribution: string;
  drawing: string;
}

export interface Technology {
  slug: 'python' | 'typescript' | 'angular' | 'rxjs' | 'claude-code';
  name: string;
  note: string | null;
}

export interface Milestone {
  title: string;
  note: string | null;
  credit: Link | null;
  drawing: string;
}

export interface Profile {
  name: string;
  role: string;
  intro: string;
  employer: string;
  clientWorkIntro: string;
  clientWork: ClientProject[];
  technologies: Technology[];
  milestones: Milestone[];
  email: string;
  phone: string | null;
  links: Link[];
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  live: 'Live',
  'in-progress': 'In progress',
  placeholder: 'Coming soon',
};

/** Body of POST /api/contact. `website` is a honeypot that people leave empty. */
export interface ContactRequest {
  name: string;
  email: string;
  message: string;
  website: string;
}

/** Error codes returned by POST /api/contact. */
export type ContactError = 'invalid' | 'send-failed' | 'unexpected';
