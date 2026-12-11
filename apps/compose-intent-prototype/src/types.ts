export interface ComposerStage {
  slug: string;
  number: string;
  name: string;
  phase: string;
  produces: string[];
  consumes: Array<{ artifact: string; required: boolean; conditional_on?: string }>;
  reviewClass: "adversarial" | "advisory" | null;
}

export interface ComposerScope {
  name: string;
  description: string;
  depth: string;
  testStrategy: string | null;
  reviewCap: string | null;
  guardPolicy: string;
  existingCode: boolean;
  ceremony: Record<string, string>;
  stages: Record<string, "EXECUTE" | "SKIP">;
}

export interface ComposerData {
  version: string;
  phases: Array<{ slug: string; label: string }>;
  flags: {
    depth: string[];
    testStrategy: string[];
    review: string[];
    guardPolicy: string[];
    projectType: string[];
    ceremony: Array<{ key: string; flag: string; label: string }>;
    ceremonyValues: string[];
  };
  stages: ComposerStage[];
  scopes: ComposerScope[];
}

export type ComposerState = {
  scope: string;
  projectType: "detect" | "greenfield" | "brownfield";
  guardPolicy: string;
  depth: string;
  testStrategy: string | null;
  review: string | null;
  ceremony: Record<string, string>;
  grid: Record<string, boolean>;
  description: string;
};

export type ComposeMode = "predefined" | "ai";

export type RunFlow = "fresh" | "review-open" | "questions" | "artifacts-growing";