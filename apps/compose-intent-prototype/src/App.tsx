import { useCallback, useEffect, useState } from "react";
import { scopeDefaults } from "@composer-logic";
import { Shell, type IntentNav } from "./layout/Shell";
import { ComposePage } from "./pages/ComposePage";
import { DashboardPage } from "./pages/DashboardPage";
import { ReviewPage } from "./pages/ReviewPage";
import { WorkPage } from "./pages/WorkPage";
import { NewSpaceDialog } from "./components/NewSpaceDialog";
import {
  DEMO_INTENT_PROMPT,
  DEMO_INTENT_TITLE,
  PRIMARY_SPACE_ID,
  SPACE_CARDS,
  type SpaceCard,
} from "./data/demo";
import type { ComposerData, ComposerState, RunFlow } from "./types";
import "./App.css";

export function App() {
  const [data, setData] = useState<ComposerData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [state, setState] = useState<ComposerState | null>(null);
  const [title, setTitle] = useState(DEMO_INTENT_TITLE);

  const [route, setRoute] = useState<"dashboard" | "intent">("dashboard");
  const [nav, setNav] = useState<IntentNav>("work");
  const [flow, setFlow] = useState<RunFlow>("review-open");
  const [spaces, setSpaces] = useState<SpaceCard[]>(SPACE_CARDS);
  const [newSpaceOpen, setNewSpaceOpen] = useState(false);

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
          description: DEMO_INTENT_PROMPT,
        });
      })
      .catch((e: Error) => setLoadError(e.message));
  }, []);

  const patch = useCallback((p: Partial<ComposerState>) => {
    setState((prev) => (prev ? { ...prev, ...p } : prev));
  }, []);

  const openDemoIntent = () => {
    setRoute("intent");
    setNav(flow === "review-open" ? "review" : "work");
  };

  const openSpace = (space: SpaceCard) => {
    if (space.id === PRIMARY_SPACE_ID) openDemoIntent();
    else setRoute("dashboard");
  };

  const loadWorkshopDemo = () => {
    if (!data) return;
    setTitle(DEMO_INTENT_TITLE);
    setState({ ...(scopeDefaults(data, "workshop") as ComposerState), description: DEMO_INTENT_PROMPT });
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
        <DashboardPage
          spaces={spaces}
          onOpenSpace={openSpace}
          onNewSpace={() => setNewSpaceOpen(true)}
        />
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
      onOpenDemoIntent={openDemoIntent}
      onNewSpace={() => setNewSpaceOpen(true)}
      railSpaces={spaces.map((s) => s.name)}
    >
      {main}
      <NewSpaceDialog
        open={newSpaceOpen}
        onOpenChange={setNewSpaceOpen}
        onCreated={(space) => setSpaces((prev) => [space, ...prev])}
      />
    </Shell>
  );
}