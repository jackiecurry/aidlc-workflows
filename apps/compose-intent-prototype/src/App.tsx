import { useCallback, useEffect, useState } from "react";
import { scopeDefaults } from "@composer-logic";
import { Shell, type IntentNav } from "./layout/Shell";
import { ComposePage } from "./pages/ComposePage";
import { WorkPage } from "./pages/WorkPage";
import type { ComposerData, ComposerState } from "./types";
import "./App.css";

const DEMO_TITLE = "Designer's Library";
const DEMO_PROMPT =
  "I want to create a library of all of my prototypes. Organized in a way that makes it easy to find, search. Copy, extend, etc. It should use the taxonomy design system components, be accessible, usable, beautiful, easy to read. Have good information hierarchy.";

export function App() {
  const [data, setData] = useState<ComposerData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [state, setState] = useState<ComposerState | null>(null);
  const [title, setTitle] = useState(DEMO_TITLE);
  const [nav, setNav] = useState<IntentNav>("compose");

  useEffect(() => {
    fetch("/composer-data.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<ComposerData>;
      })
      .then((json) => {
        setData(json);
        setState(scopeDefaults(json, "feature") as ComposerState);
      })
      .catch((e: Error) => setLoadError(e.message));
  }, []);

  const patch = useCallback((p: Partial<ComposerState>) => {
    setState((prev) => (prev ? { ...prev, ...p } : prev));
  }, []);

  const loadWorkshopDemo = () => {
    if (!data) return;
    setTitle(DEMO_TITLE);
    setState({ ...(scopeDefaults(data, "workshop") as ComposerState), description: DEMO_PROMPT });
    setNav("compose");
  };

  if (loadError) {
    return (
      <div className="tw-shell tw-shell--bare">
        <p>Could not load composer data: {loadError}</p>
      </div>
    );
  }

  if (!data || !state) {
    return (
      <div className="tw-shell tw-shell--bare">
        <p>Loading…</p>
      </div>
    );
  }

  const breadcrumb = nav === "compose" ? "Compose" : nav === "work" ? "Work" : nav === "graph" ? "Graph" : "Overview";

  return (
    <Shell
      breadcrumbTail={breadcrumb}
      intentNav={nav}
      onIntentNav={setNav}
      showIntentSubnav
    >
      <div className="tw-main-inner">
        <div className="tw-proto-bar">
          <span>Prototype — matches TaxWell screenshots; edit as we go.</span>
          <button type="button" className="tw-btn tw-btn--outline" onClick={loadWorkshopDemo}>
            Workshop demo
          </button>
        </div>
        {nav === "work" ? <WorkPage /> : nav === "compose" ? (
          <ComposePage data={data} state={state} onState={patch} title={title} onTitle={setTitle} />
        ) : (
          <div className="tw-card">
            <h2>{breadcrumb}</h2>
            <p className="tw-muted">Placeholder — wire Overview / Graph from your next screenshots.</p>
          </div>
        )}
      </div>
    </Shell>
  );
}