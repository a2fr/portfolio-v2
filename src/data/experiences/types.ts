import type { Lang } from "@/i18n/langs";

/** One system layer of the architecture diagram, drawn as a row of boxes. Layers are listed top to bottom. */
export interface ArchitectureLayer {
  title: string;
  nodes: { name: string; note: string }[];
  /** What flows from this layer down to the next one; written beside the arrow between them. */
  flow?: string;
}

/** A technical decision, written so the trade-off is visible: what was hard, what was weighed, what it cost. */
export interface Decision {
  title: string;
  problem: string;
  options: string;
  choice: string;
  cost: string;
}

/** The engineering case study behind an experience. Its three parts are the window's views after the overview. */
export interface CaseStudyCopy {
  architecture: {
    intro: string;
    layers: ArchitectureLayer[];
    /** Points the diagram cannot show: boundaries, rules, what runs where. */
    notes: { title: string; text: string }[];
  };
  decisions: Decision[];
  results: {
    /** `how` says where the figure comes from, so it can be checked. */
    metrics: { value: string; label: string; how: string }[];
    limits: string[];
    next: string[];
  };
}

export interface ExperienceCopy {
  tagline: string;
  facts: [label: string, text: string][];
  sections: { title: string; lines: string[] }[];
  /** Labels of `Experience.links`, in the same order. */
  linkLabels: string[];
  /** Without it the window shows the overview alone, with no view switcher. */
  caseStudy?: CaseStudyCopy;
}

/** One app of the desktop's dock: a job or a project, described in every language. */
export interface Experience {
  /** Stable name of the experience, for a link that opens the desktop on it. */
  slug: string;
  title: string;
  stack: string[];
  links: string[];
  /** Brand colour of the stack chips and the main button. */
  accent: string;
  copy: Record<Lang, ExperienceCopy>;
}
