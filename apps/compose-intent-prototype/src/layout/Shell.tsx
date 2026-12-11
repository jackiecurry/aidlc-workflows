import {
  ACTIVE_INTENTS,
  DEMO_INTENT_TITLE,
  DEMO_USER_INITIALS,
  PRIMARY_SPACE_NAME,
  RAIL_SPACES,
} from "@/data/demo";
import type { ReactNode } from "react";

export type IntentNav = "overview" | "work" | "compose" | "graph" | "review";

type Props = {
  mode: "dashboard" | "intent";
  breadcrumbTail?: string;
  children: ReactNode;
  intentNav?: IntentNav;
  onIntentNav?: (nav: IntentNav) => void;
  onGoDashboard?: () => void;
  onOpenDemoIntent?: () => void;
  onNewSpace?: () => void;
  railSpaces?: string[];
};

export function Shell({
  mode,
  breadcrumbTail,
  children,
  intentNav,
  onIntentNav,
  onGoDashboard,
  onOpenDemoIntent,
  onNewSpace,
  railSpaces = RAIL_SPACES,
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
              <span>{PRIMARY_SPACE_NAME}</span>
              <span className="tw-crumb__sep">›</span>
              <button type="button" className="tw-crumb__link" onClick={onOpenDemoIntent}>
                {DEMO_INTENT_TITLE}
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
            {DEMO_USER_INITIALS}
          </button>
        </div>
      </header>

      <div className="tw-body">
        <aside className="tw-rail">
          <div className="tw-rail__section">
            <div className="tw-rail__head">
              <span>Spaces</span>
              <span className="tw-rail__icons">
                <button type="button" className="tw-rail__iconbtn" aria-label="Sort spaces">
                  ⇅
                </button>
                <button type="button" className="tw-rail__iconbtn" aria-label="New space" onClick={onNewSpace}>
                  +
                </button>
              </span>
            </div>
            {railSpaces.map((name) => (
              <button
                key={name}
                type="button"
                className={`tw-rail__row${name === PRIMARY_SPACE_NAME && mode === "intent" ? " tw-rail__row--on" : ""}`}
                onClick={name === PRIMARY_SPACE_NAME ? onOpenDemoIntent : undefined}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="tw-rail__section">
            <div className="tw-rail__head">
              <span>Active</span>
              <span className="tw-rail__pill">{ACTIVE_INTENTS.length}</span>
            </div>
            {ACTIVE_INTENTS.map((item) => (
              <div key={item.title} className="tw-active">
                <div className="tw-active__meta">{item.space}</div>
                <button
                  type="button"
                  className="tw-active__title"
                  onClick={item.primary ? onOpenDemoIntent : undefined}
                >
                  {item.running ? <span className="tw-spinner" aria-hidden /> : null}
                  {item.title}
                </button>
                {item.primary && mode === "intent" && onIntentNav ? (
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