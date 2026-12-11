import { useCallback, useEffect, useState } from "react";
import { scopeDefaults } from "@composer-logic";
import { Shell, type IntentNav } from "./layout/Shell";
import { ComposePage } from "./pages/ComposePage";
import { DashboardPage } from "./pages/DashboardPage";
import { ReviewPage } from "./pages/ReviewPage";
import { WorkPage } from "./pages/WorkPage";
import type { SpaceCard } from "./data/spaces";
import type { ComposerData, ComposerState, RunFlow } from "./types";
import "./App.css";

const DEMO_TITLE = "Designer's Library";
const DEMO_PROMPT =
  "I want to create a library of all of my prototypes. Organized in a way that makes it easy to find, search. Copy, extend, etc. It should use the taxonomy design system components, be accessible, usable, beautiful, easy to read. Have good information hierarchy.";

export function App() {
  const [data, setData] = useState<ComposerData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [state, setState] = useState<ComposerState | null>(null);
  const [title, setTitle] = useState(DEMO_TITLE);

  const [route, setRoute] = useState<"dashboard" | "intent">("dashboard");
  const [nav, setNav] = useState<IntentNav>("work");
  const [flow, setFlow] = useState<RunFlow>("review-open");

  useEffect(() => {
    fetch("/composer-data.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<ComposerData>;
      })
      .then((json) => {
        setData(json);
        setState({
          ...(scopeDefaults(json, "workshop") as ComposerState),
          description: DEMO_PROMPT,
        });
      })
      .catch((e: Error) => setLoadError(e.message));
  }, []);

  const patch = useCallback((p: Partial<ComposerState>) => {
    setState((prev) => (prev ? { ...prev, ...p } : prev));
  }, []);

  const openDesignersLibrary = () => {
    setRoute("intent");
    setNav(flow === "review-open" ? "review" : "work");
  };

  const openSpace = (space: SpaceCard) => {
    if (space.id === "jackie") openDesignersLibrary();
    else setRoute("dashboard");
  };

  const loadWorkshopDemo = () => {
    if (!data) return;
    setTitle(DEMO_TITLE);
    setState({ ...(scopeDefaults(data, "workshop") as ComposerState), description: DEMO_PROMPT });
    setFlow("review-open");
    setRoute("intent");
    setNav("compose");
  };

  const onReviewApprove = () => {
    setFlow("questions");
    setNav("work");
  };

  const onQuestionSubmit = () => {
    setFlow("artifacts-growing");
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

  const breadcrumb =
    nav === "review"
      ? "Review"
      : nav === "compose"
        ? "Compose"
        : nav === "work"
          ? "Work"
          : nav === "graph"
            ? "Graph"
            : "Overview";

  const fluid = route === "dashboard" || nav === "work" || nav === "review";
  const main =
    route === "dashboard" ? (
      <div className="tw-main-inner tw-main-inner--fluid">
        <DashboardPage onOpenSpace={openSpace} />
      </div>
    ) : (
      <div className={`tw-main-inner${fluid ? " tw-main-inner--fluid" : " tw-main-inner--form"}`}>
        <div className="tw-proto-bar">
          <span>
            Flow: {flow === "review-open" && "approve reverse-engineering →"}
            {flow === "questions" && "answer practices-discovery question →"}
            {flow === "artifacts-growing" && "artifacts generate on Work"}
            {flow === "fresh" && "start from Compose"}
          </span>
          <button type="button" className="tw-btn tw-btn--outline" onClick={loadWorkshopDemo}>
            Reset workshop demo
          </button>
        </div>
        {nav === "review" ? (
          <ReviewPage onApprove={onReviewApprove} />
        ) : nav === "work" ? (
          <WorkPage flow={flow} onOpenReview={() => setNav("review")} onQuestionSubmit={onQuestionSubmit} />
        ) : nav === "compose" ? (
          <ComposePage
            data={data}
            state={state}
            onState={patch}
            title={title}
            onTitle={setTitle}
            onStartIntent={() => {
              setFlow("review-open");
              setNav("work");
            }}
          />
        ) : (
          <div className="tw-card">
            <h2>{breadcrumb}</h2>
            <p className="tw-muted">Placeholder for Overview / Graph.</p>
          </div>
        )}
      </div>
    );

  return (
    <Shell
      mode={route}
      breadcrumbTail={route === "intent" ? breadcrumb : undefined}
      intentNav={nav === "review" ? "work" : nav}
      onIntentNav={(id) => {
        if (id === "work") setNav("work");
        else setNav(id);
      }}
      onGoDashboard={() => setRoute("dashboard")}
      onOpenDesignersLibrary={openDesignersLibrary}
    >
      {main}
    </Shell>
  );
}