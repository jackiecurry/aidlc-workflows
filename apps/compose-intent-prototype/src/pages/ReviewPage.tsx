import { useState } from "react";
import { REVIEW_ARTIFACTS } from "../data/reviewArtifacts";

type Props = {
  onApprove?: () => void;
};

export function ReviewPage({ onApprove }: Props) {
  const [drawerTab, setDrawerTab] = useState<"agent" | "timeline" | "discuss" | "preview">("preview");
  const [activeSlug, setActiveSlug] = useState(REVIEW_ARTIFACTS[0]?.slug ?? "");

  const active = REVIEW_ARTIFACTS.find((a) => a.slug === activeSlug) ?? REVIEW_ARTIFACTS[0];

  return (
    <div className="tw-review-layout">
      <div className="tw-review-main">
        <p className="tw-review-stage">Reverse engineering · gate</p>
        <div className="tw-artifact-feed">
          {REVIEW_ARTIFACTS.map((a) => (
            <article
              key={a.slug}
              className={`tw-artifact${a.slug === activeSlug ? " tw-artifact--on" : ""}`}
              onClick={() => setActiveSlug(a.slug)}
              onKeyDown={(e) => e.key === "Enter" && setActiveSlug(a.slug)}
              role="button"
              tabIndex={0}
            >
              <header className="tw-artifact__head">
                <span className="tw-artifact__slug">{a.slug.toUpperCase()}</span>
                <span className="tw-artifact__time">{a.time}</span>
                <span className="tw-artifact__actions">✎ ↗ ⎇</span>
              </header>
              <h3>{a.title}</h3>
              <p>{a.preview}</p>
              {a.slug === "architecture" ? (
                <div className="tw-diagram" aria-label="Component diagram placeholder">
                  App Shell → Discovery → Catalog → Taxonomy · Preview · Reuse
                </div>
              ) : null}
            </article>
          ))}
        </div>

        <section className="tw-decision">
          <h2>Decision</h2>
          <label className="tw-field">
            <span className="tw-label">Feedback for the agent</span>
            <textarea
              className="tw-input tw-input--area"
              rows={3}
              placeholder="What should the agent change before this stage can continue?"
            />
          </label>
          <label className="tw-field">
            <span className="tw-label">Anything to add for next time? (optional)</span>
            <textarea
              className="tw-input tw-input--area"
              rows={2}
              placeholder="A convention, constraint or gotcha that should steer future work in this project."
            />
          </label>
          <h3 className="tw-decision__preview-title">Preview: {active?.title}</h3>
          <div className="tw-decision__actions">
            <button type="button" className="tw-btn tw-btn--outline">
              Back to intent
            </button>
            <button type="button" className="tw-btn tw-btn--outline">
              Request changes
            </button>
            <button type="button" className="tw-btn tw-btn--dark" onClick={onApprove}>
              Approve — continue to practices-discovery
            </button>
          </div>
        </section>
      </div>

      <aside className="tw-drawer tw-drawer--review">
        <div className="tw-drawer__tabs">
          {(
            [
              ["agent", "Agent"],
              ["timeline", "Timeline"],
              ["discuss", "Discuss"],
              ["preview", "Preview"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`tw-drawer__tab${drawerTab === id ? " tw-drawer__tab--on" : ""}`}
              onClick={() => setDrawerTab(id)}
            >
              {label}
              {id === "timeline" ? <span className="tw-drawer__badge">68</span> : null}
            </button>
          ))}
        </div>
        {drawerTab === "preview" ? (
          <div className="tw-deps">
            <div className="tw-deps__head">
              <span className="tw-dot tw-dot--accent" />
              DEPENDENCIES
            </div>
            <h3>Dependencies</h3>
            <p className="tw-deps__section">
              <strong>Declared dependencies</strong>
              <br />
              None. There are no dependency manifests or lock files in the repository.
            </p>
            <p className="tw-deps__section">
              <strong>Internal cross-package dependencies</strong>
              <br />
              None (single file, no packages).
            </p>
            <table className="tw-deps__table">
              <thead>
                <tr>
                  <th>Dependency</th>
                  <th>Type</th>
                  <th>Relationship</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Taxwell.Design.Components</td>
                  <td>UI component library + design tokens</td>
                  <td>Read-only consumer</td>
                </tr>
              </tbody>
            </table>
            <p className="tw-help">
              Repo is read to learn the API; it does not join the intent unless a later stage requires changes.
            </p>
          </div>
        ) : (
          <p className="tw-muted">Tab placeholder — wire from your next screenshot.</p>
        )}
      </aside>
    </div>
  );
}