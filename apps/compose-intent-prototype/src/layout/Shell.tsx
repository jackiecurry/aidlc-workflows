import type { ReactNode } from "react";

export type IntentNav = "overview" | "work" | "compose" | "graph" | "review";

type Props = {
  mode: "dashboard" | "intent";
  breadcrumbTail?: string;
  children: ReactNode;
  intentNav?: IntentNav;
  onIntentNav?: (nav: IntentNav) => void;
  onGoDashboard?: () => void;
  onOpenDesignersLibrary?: () => void;
};

const SPACES = [
  "Jackie.Curry",
  "LiftOff",
  "Drake Estimator (training)",
  "DIFM TY 26",
  "Taxwell.Ops.Kuben",
];

const ACTIVE = [
  { space: "Jackie.Curry", title: "Designer's Library", running: true },
  { space: "Drake Estimator", title: "Estimator v2", running: false },
  { space: "DIFM TY 26", title: "DIFM integration with Guided…", running: false },
];

export function Shell({
  mode,
  breadcrumbTail,
  children,
  intentNav,
  onIntentNav,
  onGoDashboard,
  onOpenDesignersLibrary,
}: Props) {
  return (
    <div className="tw-shell">
      <header className="tw-top">
        <div className="tw-top__left">
          <button type="button" className="tw-brandbtn" onClick={onGoDashboard}>
            <span className="tw-logo" aria-hidden>
              ◆
            </span>
            <span className="tw-brand">AI-DLC{mode === "dashboard" ? " Spaces" : ""}</span>
          </button>
          {mode === "intent" ? (
            <nav className="tw-crumb" aria-label="Breadcrumb">
              <button type="button" className="tw-crumb__link" onClick={onGoDashboard}>
                Spaces
              </button>
              <span className="tw-crumb__sep">›</span>
              <span>Jackie.Curry</span>
              <span className="tw-crumb__sep">›</span>
              <button type="button" className="tw-crumb__link" onClick={onOpenDesignersLibrary}>
                Designer's Library
              </button>
              {breadcrumbTail ? (
                <>
                  <span className="tw-crumb__sep">›</span>
                  <span className="tw-crumb__here">{breadcrumbTail}</span>
                </>
              ) : null}
            </nav>
          ) : null}
        </div>
        <div className="tw-top__right">
          <div className="tw-search">
            <span className="tw-search__ph">Search…</span>
            <kbd>⌘K</kbd>
          </div>
          <button type="button" className="tw-iconbtn" aria-label="Theme">
            ☀
          </button>
          <button type="button" className="tw-avatar" aria-label="Profile">
            JC
          </button>
        </div>
      </header>

      <div className="tw-body">
        <aside className="tw-rail">
          <div className="tw-rail__section">
            <div className="tw-rail__head">
              <span>Spaces</span>
              <span className="tw-rail__icons">⇅ +</span>
            </div>
            {SPACES.map((name) => (
              <button
                key={name}
                type="button"
                className={`tw-rail__row${name === "Jackie.Curry" && mode === "intent" ? " tw-rail__row--on" : ""}`}
                onClick={name === "Jackie.Curry" ? onOpenDesignersLibrary : undefined}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="tw-rail__section">
            <div className="tw-rail__head">
              <span>Active</span>
              <span className="tw-rail__pill">3</span>
            </div>
            {ACTIVE.map((item) => (
              <div key={item.title} className="tw-active">
                <div className="tw-active__meta">{item.space}</div>
                <button
                  type="button"
                  className="tw-active__title"
                  onClick={item.title === "Designer's Library" ? onOpenDesignersLibrary : undefined}
                >
                  {item.running ? <span className="tw-spinner" aria-hidden /> : null}
                  {item.title}
                </button>
                {item.title === "Designer's Library" && mode === "intent" && onIntentNav ? (
                  <div className="tw-subnav">
                    {(
                      [
                        ["overview", "Overview"],
                        ["work", "Work"],
                        ["compose", "Compose"],
                        ["graph", "Graph"],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        className={`tw-subnav__item${intentNav === id ? " tw-subnav__item--on" : ""}`}
                        onClick={() => onIntentNav(id)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="tw-rail__foot">
            <span className="tw-dot tw-dot--ok" /> Connected
          </div>
        </aside>

        <main className="tw-main">{children}</main>
      </div>

      <footer className="tw-foot">AI-DLC v2.4.2 | srd</footer>
    </div>
  );
}