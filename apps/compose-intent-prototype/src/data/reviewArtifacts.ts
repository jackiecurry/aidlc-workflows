export type ReviewArtifact = {
  slug: string;
  title: string;
  time: string;
  preview: string;
};

/** Sample cards from Designer's Library first run (reverse-engineering review). */
export const REVIEW_ARTIFACTS: ReviewArtifact[] = [
  {
    slug: "business-overview",
    title: "Business Overview",
    time: "12/11/2026, 10:32:14 AM",
    preview:
      "Greenfield repo (README only). Intended domain: personal prototype catalog — find, reuse, quality bar via twl- components.",
  },
  {
    slug: "component-inventory",
    title: "Component Inventory",
    time: "12/11/2026, 10:32:59 AM",
    preview: "External reliance on Taxwell.Design.Components — twl-page, twl-sidebar, twl-card, twl-copy-button…",
  },
  {
    slug: "architecture",
    title: "Architecture",
    time: "12/11/2026, 10:32:45 AM",
    preview: "No system yet. Planned consumers: designers-library repo → Taxwell.Design.Components (external).",
  },
  {
    slug: "technology-stack",
    title: "Technology Stack",
    time: "12/11/2026, 10:33:30 AM",
    preview: "This repo: Markdown only. Inherited: TypeScript web components, twl- prefix, SSR-aware elements.",
  },
  {
    slug: "code-quality",
    title: "Code Quality Assessment",
    time: "12/11/2026, 10:33:39 AM",
    preview: "No tests, lint, or CI yet. Recommend axe checks and Azure DevOps pipeline before construction.",
  },
  {
    slug: "re-timestamp",
    title: "Reverse Engineering Timestamp",
    time: "12/11/2026, 10:33:45 AM",
    preview: "Scan on branch aidlc/designer-s-library @ c144371. CodeKB read taxwell-design components.",
  },
];