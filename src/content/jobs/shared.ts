import type { JobPosting } from "../types";

export const sharedBenefits = [
  "Work on production DeFi, RWA, and private-market infrastructure",
  "High ownership and visible product impact",
  "Close collaboration with engineering, product, and design",
  "Fast-paced environment with real mainnet systems",
  "Remote-friendly across global time zones",
];

export const defaultHowToApply = [
  "Resume or LinkedIn",
  "GitHub profile or portfolio (preferred)",
  "Examples of relevant work you're proud of",
];

export const defaultHiringProcess = [
  "Application review",
  "Technical interview",
  "Final discussion",
];

export type JobDraft = Omit<
  JobPosting,
  | "benefits"
  | "open"
  | "order"
  | "stage"
  | "techStack"
  | "howToApply"
  | "successLooksLike"
  | "hiringProcess"
  | "sourceUrl"
> & {
  open?: boolean;
  order?: number;
  stage?: string;
  techStack?: string[];
  howToApply?: string[];
  successLooksLike?: string[];
  hiringProcess?: string[];
  sourceUrl?: string;
  benefits?: string[];
};

export function defineJob(draft: JobDraft): JobPosting {
  return {
    open: draft.open ?? true,
    order: draft.order ?? 100,
    benefits: draft.benefits ?? sharedBenefits,
    howToApply: draft.howToApply ?? defaultHowToApply,
    hiringProcess: draft.hiringProcess ?? defaultHiringProcess,
    slug: draft.slug,
    title: draft.title,
    department: draft.department,
    team: draft.team,
    location: draft.location,
    type: draft.type,
    ...(draft.stage ? { stage: draft.stage } : {}),
    ...(draft.techStack?.length ? { techStack: draft.techStack } : {}),
    ...(draft.successLooksLike?.length ? { successLooksLike: draft.successLooksLike } : {}),
    ...(draft.sourceUrl ? { sourceUrl: draft.sourceUrl } : {}),
    summary: draft.summary,
    about: draft.about,
    responsibilities: draft.responsibilities,
    requirements: draft.requirements,
    niceToHave: draft.niceToHave,
  };
}
