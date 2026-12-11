import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { scopePlanSummary } from "@/planSummary";
import { suggestScopeFromText } from "@/scopeCards";
import type { ComposerData, ComposerState } from "@/types";
import {
  buildCommand,
  findScope,
  planChanges,
  planSummary,
  scopeDefaults,
} from "@composer-logic";
import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";

const CLI_OPTIONS = [
  { id: "kiro", label: "Kiro", hint: "not installed" },
  { id: "claude", label: "Claude Code", hint: "Recommended" },
  { id: "opencode", label: "OpenCode", hint: "not installed" },
  { id: "codex", label: "Codex", hint: "not installed" },
];

type Props = {
  data: ComposerData;
  state: ComposerState;
  onState: (patch: Partial<ComposerState>) => void;
  title: string;
  onTitle: (v: string) => void;
  onStartIntent?: () => void;
};

export function ComposePage({ data, state, onState, title, onTitle, onStartIntent }: Props) {
  const [stagesOpen, setStagesOpen] = useState(false);
  const [aiSteering, setAiSteering] = useState("");
  const [aiNote, setAiNote] = useState<string | null>(null);
  const [cli, setCli] = useState<string | null>(null);

  const scope = findScope(data, state.scope);
  const plan = useMemo(() => scopePlanSummary(data, state), [data, state]);
  const summary = useMemo(() => planSummary(data, state), [data, state]);
  const changes = useMemo(() => planChanges(data, state), [data, state]);
  const command = useMemo(() => buildCommand(data, state), [data, state]);

  const selectScope = (name: string) => {
    const description = state.description;
    onState({ ...scopeDefaults(data, name), description });
    setStagesOpen(false);
  };

  const onComposeAi = () => {
    const suggested = suggestScopeFromText(`${title} ${state.description} ${aiSteering}`);
    if (suggested) {
      selectScope(suggested);
      setAiNote(`Proposed scope: ${suggested}. Adjust Predefined if needed.`);
    } else {
      setAiNote("Pick a scope in Predefined — try workshop for this prompt.");
    }
  };

  const guardOn = state.guardPolicy !== "off";
  const collabOn = state.ceremony.collaborators === "on";
  const planOn = state.ceremony.plan_approval !== "off";

  return (
    <div className="tw-compose">
      <header className="tw-compose__head">
        <button type="button" className="tw-back">
          ← Back
        </button>
        <h1>Compose Intent</h1>
      </header>

      <div className="space-y-2">
        <Label htmlFor="intent-title">Title</Label>
        <Input id="intent-title" value={title} onChange={(e) => onTitle(e.target.value)} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="intent-prompt">Prompt</Label>
        <Textarea
          id="intent-prompt"
          rows={5}
          value={state.description}
          onChange={(e) => onState({ description: e.target.value })}
        />
      </div>

      <div className="tw-field tw-field--row">
        <div>
          <span className="tw-label">Attachments</span>
          <p className="tw-help">
            PDF, DOCX, XLSX, text, Markdown, CSV, HTML, images · Up to 50 files, 5 MB each, 25 MB total
          </p>
        </div>
        <button type="button" className="tw-btn tw-btn--outline">
          Attach files
        </button>
      </div>

      <div className="tw-field">
        <span className="tw-label">Agent CLI</span>
        <div className="tw-cli-row">
          {CLI_OPTIONS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`tw-cli-slot${cli === c.id ? " tw-cli-slot--on" : ""}`}
              onClick={() => setCli(c.id)}
            >
              <span className="tw-cli-slot__name">{c.label}</span>
              <span className="tw-cli-slot__hint">{c.hint}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="tw-scope-row">
        <section className="tw-scope-card">
          <h3>
            <span className="tw-scope-card__icon">✦</span> Predefined
          </h3>
          <p className="tw-help">Built-in stage sets for common work</p>
          <select
            className="tw-input"
            value={state.scope}
            onChange={(e) => selectScope(e.target.value)}
          >
            {data.scopes.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
          <p className="tw-scope-summary">
            Runs <strong>{summary.execute}</strong> of {summary.total} stages ·{" "}
            <strong>{summary.gates}</strong> approval gates
            {plan.phasesSkipped.length > 0 ? (
              <> · Skips {plan.phasesSkipped.join(", ")}</>
            ) : null}
          </p>
        </section>

        <section className="tw-scope-card">
          <h3>
            <span className="tw-scope-card__icon">✨</span> Compose with AI
          </h3>
          <p className="tw-help">Agent will evaluate and propose most appropriate stages for this intent</p>
          <input
            className="tw-input"
            placeholder="Optional steering, e.g. keep it lean, no infra changes…"
            value={aiSteering}
            onChange={(e) => setAiSteering(e.target.value)}
          />
          <button type="button" className="tw-btn tw-btn--dark tw-scope-card__compose" onClick={onComposeAi}>
            Compose
          </button>
          {aiNote ? <p className="tw-help tw-help--accent">{aiNote}</p> : null}
        </section>
      </div>

      <p className="tw-settings-note">
        Chosen for this intent by anyone on the project, saved with the rest of the selection, and locked when the
        run starts. A setting the selected scope does not offer follows that scope&apos;s defaults instead.
      </p>

      <section className="tw-card">
        <h2 className="tw-card__title">AI-DLC settings</h2>
        <div className="tw-settings-grid">
          <SettingToggle
            title="Guard Policy"
            value={guardOn ? "On" : "Off"}
            on={guardOn}
            help="When someone edits input for an already-approved stage, reopens the stage or blocks."
            onToggle={() => onState({ guardPolicy: guardOn ? "off" : "relaxed" })}
          />
          <SettingToggle
            title="Plan Approval"
            value={planOn ? "On" : "Off"}
            on={planOn}
            help="Agent presents an implementation plan for approval before building."
            onToggle={() =>
              onState({ ceremony: { ...state.ceremony, plan_approval: planOn ? "off" : "on" } })
            }
          />
          <SettingToggle
            title="Collaborators"
            value={collabOn ? "On" : "Off"}
            on={collabOn}
            help="Support personas review the lead agent's draft (extra AI reviewers, not teammates)."
            onToggle={() =>
              onState({ ceremony: { ...state.ceremony, collaborators: collabOn ? "off" : "on" } })
            }
          />
        </div>

        <div className="tw-stages-head">
          <p className="tw-stages-summary">
            <strong>{scope.name}</strong> — Runs {summary.execute} of {summary.total} · {summary.gates} approval
            gates
          </p>
          <p className="tw-callout-inline">
            You usually don&apos;t need to change checkboxes — pick the right scope above first.
          </p>
        </div>

        <Collapsible open={stagesOpen} onOpenChange={setStagesOpen} className="space-y-2">
          <CollapsibleTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              Customize stages (optional)
              <ChevronDown className={`size-4 transition-transform ${stagesOpen ? "rotate-180" : ""}`} />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-3">
          <p className="text-muted-foreground text-xs">
            Checked stages execute; unchecked are skipped. Initialization always runs.
          </p>
          {data.phases.map((phase) => (
            <div key={phase.slug} className="tw-phase-block">
              <h4>{phase.label.toUpperCase()}</h4>
              <div className="tw-stage-grid">
                {data.stages
                  .filter((s) => s.phase === phase.slug)
                  .map((stage) => {
                    const locked = phase.slug === "initialization";
                    const checked = state.grid[stage.slug];
                    const base = scope.stages[stage.slug] === "EXECUTE";
                    const changed = !locked && base !== checked;
                    return (
                      <label
                        key={stage.slug}
                        className={`tw-stage-chip${changed ? " tw-stage-chip--changed" : ""}${locked ? " tw-stage-chip--locked" : ""}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={locked}
                          onChange={() =>
                            onState({ grid: { ...state.grid, [stage.slug]: !checked } })
                          }
                        />
                        <span className="tw-stage-chip__slug">{stage.slug}</span>
                        {locked ? <span className="tw-lock" title="Always runs">lock</span> : null}
                        <span className="tw-stage-chip__human">{stage.name}</span>
                      </label>
                    );
                  })}
              </div>
            </div>
          ))}
          {(changes.skip.length > 0 || changes.add.length > 0) && (
            <Button
              type="button"
              variant="outline"
              onClick={() => onState({ grid: (scopeDefaults(data, state.scope) as ComposerState).grid })}
            >
              Reset to {state.scope} defaults
            </Button>
          )}
          </CollapsibleContent>
        </Collapsible>
      </section>

      <div className="tw-compose-foot">
        <Button
          type="button"
          size="lg"
          className="min-w-36"
          disabled={!cli || !title.trim() || !state.description.trim()}
          onClick={() => {
            void navigator.clipboard?.writeText(command);
            onStartIntent?.();
          }}
        >
          Start Intent
        </Button>
        <span className="tw-muted">
          {cli ? `Ready with ${CLI_OPTIONS.find((c) => c.id === cli)?.label}` : "Select an agent CLI to continue"}
        </span>
      </div>
    </div>
  );
}

function SettingToggle({
  title,
  value,
  on,
  help,
  onToggle,
}: {
  title: string;
  value: string;
  on: boolean;
  help: string;
  onToggle: () => void;
}) {
  return (
    <div className="tw-setting">
      <div className="tw-setting__top">
        <span>{title}</span>
        <button type="button" className={`tw-pill${on ? " tw-pill--on" : ""}`} onClick={onToggle}>
          {value}
        </button>
      </div>
      <p className="tw-help">{help}</p>
    </div>
  );
}
