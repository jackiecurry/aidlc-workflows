export type ReviewArtifact = {
  slug: string;
  title: string;
  time: string;
  preview: string;
};

/** Fictional reverse-engineering review cards for the Component Catalog demo intent. */
export const REVIEW_ARTIFACTS: ReviewArtifact[] = [
  {
    slug: "business-overview",
    title: "Business Overview",
    time: "12/11/2026, 10:32:14 AM",
    preview:
      "Greenfield repo (README only). Intended domain: internal prototype catalog — find, reuse, and quality bar via shared design-system components.",
  },
  {
    slug: "component-inventory",
    title: "Component Inventory",
    time: "12/11/2026, 10:32:59 AM",
    preview:
      "Planned reliance on Acme.Design.System — layout shells, cards, copy actions, and taxonomy primitives from the shared package.",
  },
  {
    slug: "architecture",
    title: "Architecture",
    time: "12/11/2026, 10:32:45 AM",
    preview: "No application yet. Planned flow: catalog SPA → design-system package (read-only consumer in inception).",
  },
  {
    slug: "technology-stack",
    title: "Technology Stack",
    time: "12/11/2026, 10:33:30 AM",
    preview: "This repo: documentation stub. Target stack: TypeScript, component library integration, CI checks.",
  },
  {
    slug: "code-quality",
    title: "Code Quality Assessment",
    time: "12/11/2026, 10:33:39 AM",
    preview: "No tests, lint, or CI yet. Recommend accessibility checks and pipeline gates before construction.",
  },
  {
    slug: "re-timestamp",
    title: "Reverse Engineering Timestamp",
    time: "12/11/2026, 10:33:45 AM",
    preview: "Scan on branch feature/component-catalog @ a1b2c3d. Knowledge base read for design-system API surface.",
  },
];