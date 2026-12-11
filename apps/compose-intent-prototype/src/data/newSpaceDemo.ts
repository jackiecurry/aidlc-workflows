export type GitProviderId = "github" | "gitlab" | "bitbucket" | "azure-devops" | "codecommit";

export const GIT_PROVIDERS: { id: GitProviderId; label: string }[] = [
  { id: "github", label: "GitHub" },
  { id: "gitlab", label: "GitLab" },
  { id: "bitbucket", label: "Bitbucket" },
  { id: "azure-devops", label: "Azure DevOps" },
  { id: "codecommit", label: "AWS CodeCommit" },
];

export type DemoRepo = {
  id: string;
  path: string;
  locked?: boolean;
};

export const DEMO_REPOSITORIES: DemoRepo[] = [
  { id: "catalog", path: "Acme Corp / Platform / component-catalog" },
  { id: "checkout", path: "Acme Corp / Commerce / checkout-web" },
  { id: "mobile", path: "Acme Corp / Mobile / retail-app", locked: true },
  { id: "gateway", path: "Acme Corp / Platform / api-gateway" },
  { id: "tokens", path: "Acme Corp / Design / token-pipeline" },
  { id: "devops", path: "Acme Corp / DevOps / deploy-kit", locked: true },
  { id: "docs", path: "Acme Corp / Platform / developer-docs" },
];

export function suggestedSpaceName(repoPath: string): string {
  const slug = repoPath.split("/").pop()?.trim() ?? "New.Space";
  const dotted = slug
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(".");
  return dotted || "New.Space";
}

export function repoSlugForForm(repoPath: string): string {
  return repoPath.replace(/\s*\/\s*/g, "/").replace(/ /g, "_");
}