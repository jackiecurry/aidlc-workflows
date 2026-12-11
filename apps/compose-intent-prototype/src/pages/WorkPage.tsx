import { QuestionsCard } from "@/components/QuestionsCard";
import { RightDrawer } from "@/components/RightDrawer";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_INTENT_TITLE } from "@/data/demo";
import { REVIEW_ARTIFACTS } from "@/data/reviewArtifacts";
import type { RunFlow } from "@/types";
import { Info } from "lucide-react";

type Props = {
  flow: RunFlow;
  onOpenReview?: () => void;
  onQuestionSubmit?: () => void;
};

export function WorkPage({ flow, onOpenReview, onQuestionSubmit }: Props) {
  const inceptionDone = flow === "questions" || flow === "artifacts-growing" ? 2 : flow === "review-open" ? 1 : 0;
  const showQuestions = flow === "questions";
  const showProducts = flow !== "review-open" || inceptionDone >= 1;

  return (
    <div className="tw-work-layout">
      <div className="tw-work-main">
        <header className="tw-work__head">
          <h1>{DEMO_INTENT_TITLE}</h1>
          <div className="tw-work__badges">
            <span className="tw-chip">AI-DLC 2.11.4</span>
            <span className="tw-chip">Autonomous construction</span>
          </div>
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            workshop
          </Badge>
        </header>

        <div className="tw-phases" aria-label="Phase progress">
          {[
            { name: "Inception", done: inceptionDone, n: 9, active: true },
            { name: "Construction", done: 0, n: 7, active: false },
            { name: "Operation", done: 0, n: 7, active: false },
          ].map((p, i) => (
            <div
              key={p.name}
              className={`tw-phase${i < 2 ? " tw-phase--arrow" : ""}${p.active ? " tw-phase--active" : ""}`}
            >
              <span className={`tw-phase__ring${p.done > 0 ? " tw-phase__ring--on" : ""}`} />
              <span className="tw-phase__name">{p.name}</span>
              <span className="tw-phase__count">
                {p.done}/{p.n} selected stages
              </span>
            </div>
          ))}
        </div>

        {showQuestions ? <QuestionsCard onSubmit={() => onQuestionSubmit?.()} /> : null}

        {flow === "review-open" && !showQuestions ? (
          <Alert className="flex flex-wrap items-center justify-between gap-3 border-blue-200 bg-blue-50 text-blue-950">
            <AlertDescription>
              <strong>Review open:</strong> reverse-engineering artifacts are ready. Approve to continue to
              practices-discovery (questions follow approval).
            </AlertDescription>
            <Button type="button" onClick={onOpenReview}>
              Open review gate
            </Button>
          </Alert>
        ) : null}

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Work products</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
          <Alert className="border-blue-200 bg-blue-50 text-blue-950">
            <Info className="size-4" />
            <AlertDescription>
              Some stages are excluded from this scope (workshop).{" "}
              <button type="button" className="text-primary underline">
                Ideation skipped (7 stages)
              </button>
            </AlertDescription>
          </Alert>

          {!showProducts ? (
            <p className="tw-muted">Artifacts appear after the first gate approves.</p>
          ) : (
            <ul className="tw-product-tree">
              <li>
                <strong>Inception</strong>
                <ul>
                  <li>
                    <button type="button" className="tw-link" onClick={onOpenReview}>
                      Reverse Engineering
                    </button>
                    <ul>
                      {REVIEW_ARTIFACTS.map((a) => (
                        <li key={a.slug}>
                          <button type="button" className="tw-product tw-product--inline" onClick={onOpenReview}>
                            {a.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </li>
                  {flow !== "review-open" ? (
                    <li>
                      Practices Discovery
                      {showQuestions ? <span className="tw-muted"> — awaiting your answer</span> : null}
                    </li>
                  ) : null}
                </ul>
              </li>
            </ul>
          )}
          </CardContent>
        </Card>
      </div>

      <RightDrawer timelineCount={showQuestions ? 63 : 68} />
    </div>
  );
}