import { useCallback, useEffect, useMemo, useState } from "react";
import {
  buildCommand,
  findScope,
  planChanges,
  scopeDefaults,
} from "@composer-logic";
import { MORE_SCOPES, PRIMARY_SCOPES, suggestScopeFromText } from "./scopeCards";
import { scopePlanSummary } from "./planSummary";
import type { ComposeMode, ComposerData, ComposerState } from "./types";

const SAMPLE_CLI = [
  { id: "cursor", label: "Cursor", hint: "Cloud or desktop agent" },
  { id: "claude", label: "Claude Code", hint: "Terminal harness" },
] as const;

const DEMO = {
  title: "Designer's Library",
  prompt:
    "Build a library of UI prototypes with taxonomy, design-system tokens, and accessible patterns for internal designers.",
};

export function App() {
  const [data, setData] = useState<ComposerData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [mode, setMode] = useState<ComposeMode>("predefined");
  const [title, setTitle] = useState("");
  const [cli, setCli] = useState<string | null>(null);
  const [stagesOpen, setStagesOpen] = useState(false);
  const [state, setState] = useState<ComposerState | null>(null);
  const [aiHint, setAiHint] = useState<string | null>(null);

  useEffect(() => {
    fetch("/composer-data.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<ComposerData>;
      })
      .then((json) => {
        const initial = scopeDefaults(json, "workshop") as ComposerState;
        setData(json);
        setState(initial);
      })
      .catch((e: Error) => setLoadError(e.message));
  }, []);

  const patch = useCallback((patch: Partial<ComposerState>) => {
    setState((prev) => (prev ? { ...prev, ...patch } : prev));
  }, []);

  const selectScope = useCallback(
    (scopeName: string) => {
      if (!data) return;
      const description = state?.description ?? "";
      const next = scopeDefaults(data, scopeName) as ComposerState;
      setState({ ...next, description });
      setStagesOpen(false);
    },
    [data, state?.description],
  );

  const plan = useMemo(() => {
    if (!data || !state) return null;
    return scopePlanSummary(data, state);
  }, [data, state]);

  const command = useMemo(() => {
    if (!data || !state) return "";
    return buildCommand(data, state);
  }, [data, state]);

  const changes = useMemo(() => {
    if (!data || !state) return { skip: [] as string[], add: [] as string[] };
    return planChanges(data, state);
  }, [data, state]);

  const onComposeWithAi = () => {
    const text = `${title} ${state?.description ?? ""}`.trim();
    const suggested = suggestScopeFromText(text);
    if (suggested && data) {
      selectScope(suggested);
      setAiHint(`Recommended scope: ${suggested} — based on your title and prompt. You can change it below.`);
    } else {
      setAiHint("Couldn't infer a scope — pick Workshop, Feature, or Express below.");
    }
    setMode("predefined");
  };

  const loadDemo = () => {
    setTitle(DEMO.title);
    patch({ description: DEMO.prompt });
    selectScope("workshop");
  };

  if (loadError) {
    return (
      <div className="shell">
        <p className="banner banner--warn">
          Could not load composer data ({loadError}). Run{" "}
          <code>bun scripts/docs-composer-data.ts apps/compose-intent-prototype/public/composer-data.json</code>.
        </p>
      </div>
    );
  }

  if (!data || !state || !plan) {
    return (
      <div className="shell shell--center">
        <p>Loading plan data…</p>
      </div>
    );
  }

  const scope = findScope(data, state.scope);
  const customStages = changes.skip.length > 0 || changes.add.length > 0;

  return (
    <div className="shell">
      <header className="topbar">
        <div className="topbar__brand">
          <span className="topbar__product">AI-DLC</span>
          <span className="topbar__sep">/</span>
          <span>Jackie.Curry</span>
          <span className="topbar__sep">/</span>
          <span className="topbar__muted">Compose Intent</span>
        </div>
        <span className="pill">Prototype · sample data · v{data.version}</span>
      </header>

      <div className="layout">
        <aside className="rail" aria-label="Spaces">
          <p className="rail__heading">Spaces</p>
          <button type="button" className="rail__item rail__item--active">
            Jackie.Curry
          </button>
          <button type="button" className="rail__item rail__item--ghost">
            Drake Estimator (training)
          </button>
          <button type="button" className="rail__item rail__item--ghost">
            LiftOff
          </button>
        </aside>

        <main className="main">
          <div className="main__head">
            <h1>Compose Intent</h1>
            <button type="button" className="btn btn--ghost" onClick={loadDemo}>
              Load Designer's Library demo
            </button>
          </div>

          <p className="callout">
            <strong>Pick a scope, not 33 checkboxes.</strong> Scopes are vetted recipes. Expand{" "}
            <em>Advanced plan</em> only when a lead is trimming stages on purpose.
          </p>

          <div className="mode-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "predefined"}
              className={mode === "predefined" ? "mode-tabs__on" : ""}
              onClick={() => setMode("predefined")}
            >
              Predefined scope
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "ai"}
              className={mode === "ai" ? "mode-tabs__on" : ""}
              onClick={() => setMode("ai")}
            >
              Compose with AI
            </button>
          </div>

          {mode === "ai" ? (
            <section className="panel">
              <label className="field">
                <span className="field__label">Describe the work</span>
                <textarea
                  rows={4}
                  value={state.description}
                  onChange={(e) => patch({ description: e.target.value })}
                  placeholder="e.g. Facilitated workshop to prototype a component library with taxonomy and a11y checks"
                />
              </label>
              <button type="button" className="btn btn--primary" onClick={onComposeWithAi}>
                Compose recommendation
              </button>
              {aiHint ? <p className="hint">{aiHint}</p> : null}
            </section>
          ) : null}

          <section className="panel">
            <h2 className="panel__title">1. Choose scope</h2>
            <div className="scope-grid">
              {PRIMARY_SCOPES.map((card) => {
                const s = data.scopes.find((x) => x.name === card.id);
                const count = s
                  ? Object.values(s.stages).filter((a) => a === "EXECUTE").length
                  : "?";
                const on = state.scope === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`scope-card${on ? " scope-card--on" : ""}`}
                    onClick={() => selectScope(card.id)}
                  >
                    <span className="scope-card__title">{card.title}</span>
                    <span className="scope-card__meta">{count} stages</span>
                    <span className="scope-card__blurb">{card.blurb}</span>
                    <span className="scope-card__when">When: {card.when}</span>
                  </button>
                );
              })}
            </div>
            <label className="field field--inline">
              <span className="field__label">More scopes</span>
              <select
                value={MORE_SCOPES.includes(state.scope as (typeof MORE_SCOPES)[number]) ? state.scope : ""}
                onChange={(e) => e.target.value && selectScope(e.target.value)}
              >
                <option value="">—</option>
                {MORE_SCOPES.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
                {!PRIMARY_SCOPES.some((c) => c.id === state.scope) &&
                !MORE_SCOPES.includes(state.scope as (typeof MORE_SCOPES)[number]) ? (
                  <option value={state.scope}>{state.scope}</option>
                ) : null}
              </select>
            </label>
          </section>

          <section className="panel">
            <h2 className="panel__title">2. Intent</h2>
            <label className="field">
              <span className="field__label">Title</span>
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Designer's Library" />
            </label>
            <label className="field">
              <span className="field__label">Prompt</span>
              <textarea
                rows={3}
                value={state.description}
                onChange={(e) => patch({ description: e.target.value })}
                placeholder="What to build and for whom"
              />
            </label>
          </section>

          <section className="panel summary" aria-live="polite">
            <h2 className="panel__title">Plan summary</h2>
            <dl className="summary__dl">
              <div>
                <dt>Scope</dt>
                <dd>
                  <span className="tag">{state.scope}</span> — {scope.description}
                </dd>
              </div>
              <div>
                <dt>Runs</dt>
                <dd>
                  {plan.summary.execute} stages · ~{plan.summary.gates} human approval gates · Initialization
                  automatic
                </dd>
              </div>
              <div>
                <dt>Phases</dt>
                <dd>{plan.phasesRun.join(" → ")}</dd>
              </div>
              {plan.phasesSkipped.length > 0 ? (
                <div>
                  <dt>Skipped phases</dt>
                  <dd>{plan.phasesSkipped.join(", ")}</dd>
                </div>
              ) : null}
              {customStages ? (
                <div>
                  <dt>Custom plan</dt>
                  <dd>
                    {changes.skip.length} skipped, {changes.add.length} added vs stock {state.scope}
                  </dd>
                </div>
              ) : null}
            </dl>
            {state.scope === "workshop" ? (
              <p className="hint">
                Workshop skips Ideation discovery stages; the facilitator sets intent up front. Collaborators are extra{" "}
                <em>AI</em> reviewers (not your teammates in the room).
              </p>
            ) : null}
          </section>

          <section className="panel">
            <h2 className="panel__title">3. Agent CLI</h2>
            <div className="cli-grid">
              {SAMPLE_CLI.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`cli-card${cli === item.id ? " cli-card--on" : ""}`}
                  onClick={() => setCli(item.id)}
                >
                  <span className="cli-card__title">{item.label}</span>
                  <span className="cli-card__hint">{item.hint}</span>
                </button>
              ))}
            </div>
          </section>

          <details
            className="panel panel--advanced"
            open={stagesOpen}
            onToggle={(e) => setStagesOpen((e.target as HTMLDetailsElement).open)}
          >
            <summary>Advanced plan (optional) — change individual stages</summary>
            <p className="hint">
              Ticked = runs. Uncheck only when you accept missing artifacts. Initialization always runs.
            </p>
            {data.phases.map((phase) => (
              <fieldset key={phase.slug} className="phase">
                <legend>{phase.label}</legend>
                <div className="phase__grid">
                  {data.stages
                    .filter((s) => s.phase === phase.slug)
                    .map((stage) => {
                      const locked = phase.slug === "initialization";
                      const base = scope.stages[stage.slug] === "EXECUTE";
                      const checked = state.grid[stage.slug];
                      const changed = !locked && base !== checked;
                      return (
                        <label key={stage.slug} className={changed ? "stage stage--changed" : "stage"}>
                          <input
                            type="checkbox"
                            disabled={locked}
                            checked={checked}
                            onChange={() =>
                              patch({ grid: { ...state.grid, [stage.slug]: !checked } })
                            }
                          />
                          <span className="stage__title">
                            {stage.number} {stage.name}
                          </span>
                          <span className="stage__slug">{stage.slug}</span>
                          {changed ? (
                            <span className="stage__tag">{base ? "skip" : "add"}</span>
                          ) : null}
                        </label>
                      );
                    })}
                </div>
              </fieldset>
            ))}
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => patch({ grid: (scopeDefaults(data, state.scope) as ComposerState).grid })}
            >
              Reset stages to {state.scope} defaults
            </button>
          </details>

          <section className="panel panel--command">
            <h2 className="panel__title">Generated start command</h2>
            <pre className="command">{command || "/aidlc — add a prompt above"}</pre>
            <button
              type="button"
              className="btn btn--primary btn--large"
              disabled={!cli || !title.trim() || !state.description.trim()}
              onClick={() => navigator.clipboard?.writeText(command)}
            >
              {cli && title && state.description ? "Start Intent (copies command)" : "Select CLI, title, and prompt"}
            </button>
          </section>
        </main>
      </div>
    </div>
  );
}