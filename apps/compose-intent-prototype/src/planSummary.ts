import type { ComposerData, ComposerScope, ComposerState } from "./types";
import { findScope, planGrid, planSummary } from "@composer-logic";

export function executedPhases(data: ComposerData, scope: ComposerScope): string[] {
  const labels: string[] = [];
  for (const phase of data.phases) {
    if (phase.slug === "initialization") continue;
    const runs = data.stages.some(
      (s) => s.phase === phase.slug && scope.stages[s.slug] === "EXECUTE",
    );
    if (runs) labels.push(phase.label);
  }
  return labels;
}

export function skippedPhaseLabels(data: ComposerData, scope: ComposerScope): string[] {
  const run = new Set(executedPhases(data, scope));
  return data.phases
    .filter((p) => p.slug !== "initialization" && !run.has(p.label))
    .map((p) => p.label);
}

export function scopePlanSummary(data: ComposerData, state: ComposerState) {
  const scope = findScope(data, state.scope) as ComposerScope;
  const summary = planSummary(data, state);
  const grid = planGrid(data, state);
  const excluded = data.stages
    .filter((s) => s.phase !== "initialization" && grid[s.slug] !== "EXECUTE")
    .map((s) => `${s.number} ${s.name}`);
  return {
    scope,
    summary,
    phasesRun: executedPhases(data, scope),
    phasesSkipped: skippedPhaseLabels(data, scope),
    excludedStageLabels: excluded,
  };
}