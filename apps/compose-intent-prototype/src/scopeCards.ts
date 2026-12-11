/** UX copy for the primary scope picker (engine slugs in `id`). */
export const PRIMARY_SCOPES = [
  {
    id: "workshop",
    title: "Workshop",
    blurb: "Facilitated session: full Inception → Construction → Operation; Ideation skipped.",
    when: "Training, design labs, prototype libraries like Designer's Library.",
  },
  {
    id: "feature",
    title: "Feature",
    blurb: "Full lifecycle — all phases that apply, maximum traceability.",
    when: "Production-bound capabilities and regulated delivery.",
  },
  {
    id: "express",
    title: "Express",
    blurb: "Shortest stock path from intent to working code.",
    when: "Small builds when ceremony should stay light.",
  },
  {
    id: "poc",
    title: "Proof of concept",
    blurb: "Validate feasibility with minimal early stages.",
    when: "Spikes and go/no-go experiments.",
  },
] as const;

export const MORE_SCOPES = ["mvp", "classic", "bugfix", "enterprise", "refactor"] as const;

export function suggestScopeFromText(text: string): string | null {
  const t = text.toLowerCase();
  if (/\b(workshop|training|facilitat|lab)\b/.test(t)) return "workshop";
  if (/\b(prototype|design system|library|taxonomy|wireframe|figma)\b/.test(t)) return "workshop";
  if (/\b(poc|proof of concept|spike|feasibility)\b/.test(t)) return "poc";
  if (/\b(bug|hotfix|regression)\b/.test(t)) return "bugfix";
  if (/\b(express|fast|minimal ceremony)\b/.test(t)) return "express";
  if (/\b(feature|production|release)\b/.test(t)) return "feature";
  return null;
}