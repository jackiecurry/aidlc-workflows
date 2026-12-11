export function WorkPage() {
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
            { name: "Inception", n: 9 },
            { name: "Construction", n: 7 },
            { name: "Operation", n: 7 },
          ].map((p, i) => (
            <div key={p.name} className={`tw-phase${i < 2 ? " tw-phase--arrow" : ""}`}>
              <span className="tw-phase__ring" />
              <span className="tw-phase__name">{p.name}</span>
              <span className="tw-phase__count">0/{p.n} selected stages</span>
            </div>
          ))}
        </div>

        <section className="tw-card tw-card--work">
          <h2>Work products</h2>
          <div className="tw-alert tw-alert--info">
            <span className="tw-alert__icon">i</span>
            Some stages are intentionally excluded from this scope (workshop) and their artifacts won&apos;t be
            generated.
          </div>
          <p className="tw-muted">
            No work products yet — documents, items and code will appear here as the run progresses.
          </p>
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
              {t === "Timeline" ? <span className="tw-drawer__badge">3</span> : null}
            </button>
          ))}
        </div>
        <ul className="tw-timeline">
          <li>
            <span className="tw-dot tw-dot--accent" />
            <div>
              <strong>Initializing workspace (1 repo(s))…</strong>
              <span className="tw-muted">just now</span>
            </div>
          </li>
          <li>
            <span className="tw-dot" />
            <div>
              collaborators set to on for this intent (the workshop scope default: off)
              <span className="tw-muted">just now</span>
            </div>
          </li>
          <li>
            <span className="tw-dot" />
            <div>
              guard_policy set to relaxed for this intent (the workshop scope default: off)
              <span className="tw-muted">just now</span>
            </div>
          </li>
        </ul>
      </aside>
    </div>
  );
}