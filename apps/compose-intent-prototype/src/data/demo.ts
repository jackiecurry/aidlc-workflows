/** Fictional demo fixtures — no real workspaces or repos. */

export const DEMO_USER_INITIALS = "AR";

export const PRIMARY_SPACE_ID = "platform-library";

export const PRIMARY_SPACE_NAME = "Platform.Library";

export const DEMO_INTENT_TITLE = "Component Catalog";

export const DEMO_INTENT_PROMPT =
  "Build an internal catalog for UI prototypes and patterns: search, browse by taxonomy, copy snippets, and extend examples. Use our company design-system components, meet accessibility standards, and keep information hierarchy clear for designers and engineers.";

export type SpaceCard = {
  id: string;
  name: string;
  role: "owner" | "member";
  repo: string;
  inProgress: number;
  created: string;
  lastActivity: string;
};

export const SPACE_CARDS: SpaceCard[] = [
  {
    id: PRIMARY_SPACE_ID,
    name: PRIMARY_SPACE_NAME,
    role: "owner",
    repo: "Acme Corp / Platform / component-catalog",
    inProgress: 1,
    created: "12/8/2026",
    lastActivity: "just now",
  },
  {
    id: "checkout",
    name: "Checkout.Redesign",
    role: "owner",
    repo: "Acme Corp / Commerce / checkout-web",
    inProgress: 2,
    created: "12/5/2026",
    lastActivity: "12m ago",
  },
  {
    id: "mobile-perf",
    name: "Mobile.Performance",
    role: "member",
    repo: "Acme Corp / Mobile / retail-app",
    inProgress: 1,
    created: "11/28/2026",
    lastActivity: "1d ago",
  },
  {
    id: "api-docs",
    name: "API.Gateway.Docs",
    role: "member",
    repo: "Acme Corp / Platform / api-gateway",
    inProgress: 0,
    created: "11/15/2026",
    lastActivity: "5d ago",
  },
  {
    id: "tokens",
    name: "Design.Tokens.Sync",
    role: "member",
    repo: "Acme Corp / Design / token-pipeline",
    inProgress: 1,
    created: "10/30/2026",
    lastActivity: "2w ago",
  },
];

export const RAIL_SPACES = SPACE_CARDS.map((s) => s.name);

export const ACTIVE_INTENTS: { space: string; title: string; running: boolean; primary?: boolean }[] = [
  { space: PRIMARY_SPACE_NAME, title: DEMO_INTENT_TITLE, running: true, primary: true },
  { space: "Checkout.Redesign", title: "Cart summary v3", running: false },
  { space: "Mobile.Performance", title: "Cold-start budget", running: false },
];

export const DEMO_DESIGN_SYSTEM = "Acme.Design.System";