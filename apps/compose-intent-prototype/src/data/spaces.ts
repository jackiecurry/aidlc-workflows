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
    id: "liftoff",
    name: "LiftOff",
    role: "owner",
    repo: "Taxwell / TaxAct-Engineering / tax-earlyexperience-basicinfo",
    inProgress: 1,
    created: "12/10/2026",
    lastActivity: "just now",
  },
  {
    id: "jackie",
    name: "Jackie.Curry",
    role: "owner",
    repo: "Taxwell / Personal Repos / Jackie.Curry",
    inProgress: 1,
    created: "12/8/2026",
    lastActivity: "1m ago",
  },
  {
    id: "drake",
    name: "Drake Estimator (training)",
    role: "member",
    repo: "Taxwell / Engineering / Drakeweb.Estimator.UI",
    inProgress: 1,
    created: "12/5/2026",
    lastActivity: "8m ago",
  },
  {
    id: "difm",
    name: "DIFM TY 26",
    role: "member",
    repo: "Taxwell / TaxAct-Engineering / difm-integration",
    inProgress: 1,
    created: "12/1/2026",
    lastActivity: "2d ago",
  },
  {
    id: "ops",
    name: "Taxwell.Ops.Kuben",
    role: "member",
    repo: "Taxwell / DevOps / ops-kuben",
    inProgress: 1,
    created: "11/20/2026",
    lastActivity: "8d ago",
  },
];