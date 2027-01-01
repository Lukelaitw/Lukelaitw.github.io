import type { ReactNode } from "react";

export type Link = { label: string; href: string };

export type IconName = "email" | "cv" | "github" | "linkedin";

export type Profile = {
  name: string;
  cvPath: string;
  bio: ReactNode;
  links: (Link & { icon: IconName })[];
};

export type NewsItem = { date: string; text: ReactNode };

export type ResearchItem = {
  lab: string;
  org: string;
  period: string;
  advisor: Link;
  note?: string;
  description: ReactNode;
};

type MergedPR = { number: number; merged: string };

export type Contribution = {
  project: string;
  repo: string;
  prs: [MergedPR, ...MergedPR[]];
  description: ReactNode;
};

export type ImageFile = { src: string; width: number; height: number };

export type Thumbnail =
  | {
      kind: "image";
      src: string;
      alt: string;
      fit?: "cover" | "contain";
      // Larger, uncropped image shown when the thumbnail is clicked.
      full?: ImageFile;
    }
  | { kind: "ecg" };

export type Project = {
  title: string;
  award?: string;
  period: string;
  description: string;
  tags: string[];
  links: Link[];
  thumbnail: Thumbnail;
};

export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  note?: string;
  links: Link[];
};

export type EducationItem = {
  school: string;
  period: string;
  degree: string;
  details?: string[];
  // School emblem or logo in public/images/schools/, shown beside the entry.
  logo?: string;
};

export type SkillGroup = { label: string; items: string[] };
