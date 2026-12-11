import { QuestionsCard } from "../components/QuestionsCard";
import { REVIEW_ARTIFACTS } from "../data/reviewArtifacts";
import type { RunFlow } from "../types";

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
          <h1>Designer's Library</h1>
          <div className="tw-work__badges">
            <span className="tw-chip">AI-DLC 2.11.4</span>
            <span className="tw-chip">Autonomous construction</span>
          </div>
          <span className="tw-tag tw-tag--scope">workshop</span>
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
          <div className="tw-banner tw-banner--action">
            <p>
              <strong>Review open:</strong> reverse-engineering artifacts are ready. Approve the gate to continue to
              practices-discovery (questions follow approval).
            </p>
            <button type="button" className="tw-btn tw-btn--dark" onClick={onOpenReview}>
              Open review gate
            </button>
          </div>
        ) : null}

        <section className="tw-card tw-card--work">
          <h2>Work products</h2>
          <div className="tw-alert tw-alert--info">
            <span className="tw-alert__icon">i</span>
            Some stages are intentionally excluded from this scope (workshop) and their artifacts won&apos;t be
            generated.{" "}
            <button type="button" className="tw-link">
              Ideation skipped (7 stages)
            </button>
          </div>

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
        </section>
      </div>

      <aside className="tw-drawer" aria-label="Timeline">
        <div className="tw-drawer__tabs">
          {["Agent", "Timeline", "Discuss", "Preview"].map((t) => (
            <button
              key={t}
              type="button"
              className={`tw-drawer__tab${t === "Timeline" ? " tw-drawer__tab--on" : ""}`}
            >
              {t}
              {t === "Timeline" ? <span className="tw-drawer__badge">{showQuestions ? 63 : 68}</span> : null}
            </button>
          ))}
        </div>
        <ul className="tw-timeline">
          {showQuestions ? (
            <li>
              <span className="tw-dot tw-dot--accent" />
              <div>
                <strong>Question Q1 — practices-discovery draft</strong>
                <span className="tw-muted">just now</span>
              </div>
            </li>
          ) : null}
          <li>
            <span className="tw-dot tw-dot--accent" />
            <div>
              <strong>reverse-engineering — review gate opened</strong>
              <span className="tw-muted">10:33 AM</span>
            </div>
          </li>
          <li>
            <span className="tw-dot" />
            <div>
              collaborators set to on for this intent (workshop scope default: off)
              <span className="tw-muted">10:31 AM</span>
            </div>
          </li>
        </ul>
      </aside>
    </div>
  );
}