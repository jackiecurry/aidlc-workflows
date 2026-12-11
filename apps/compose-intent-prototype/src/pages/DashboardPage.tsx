import { useState } from "react";
import { SPACE_CARDS, type SpaceCard } from "../data/spaces";

type Props = {
  onOpenSpace: (space: SpaceCard) => void;
};

export function DashboardPage({ onOpenSpace }: Props) {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");

  const filtered = SPACE_CARDS.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="tw-dashboard">
      <header className="tw-dashboard__head">
        <div>
          <h1 className="tw-dashboard__title">
            <span className="tw-dashboard__icon">◆</span> Spaces
          </h1>
          <p className="tw-muted">Shared workspaces where people and AI agents build together.</p>
        </div>
        <button type="button" className="tw-btn tw-btn--dark">
          + New Space
        </button>
      </header>

      <div className="tw-dashboard__toolbar">
        <input
          className="tw-input tw-dashboard__search"
          placeholder="Search spaces…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select className="tw-input tw-dashboard__sort" defaultValue="activity">
          <option value="activity">Last activity</option>
          <option value="name">Name</option>
        </select>
        <div className="tw-view-toggle">
          <button
            type="button"
            className={view === "grid" ? "tw-view-toggle__on" : ""}
            onClick={() => setView("grid")}
            aria-label="Grid view"
          >
            ⊞
          </button>
          <button
            type="button"
            className={view === "list" ? "tw-view-toggle__on" : ""}
            onClick={() => setView("list")}
            aria-label="List view"
          >
            ≡
          </button>
        </div>
      </div>

      <div className={view === "grid" ? "tw-space-grid" : "tw-space-list"}>
        {filtered.map((space) => (
          <button
            key={space.id}
            type="button"
            className={`tw-space-card${space.id === "jackie" ? " tw-space-card--focus" : ""}`}
            onClick={() => onOpenSpace(space)}
          >
            <div className="tw-space-card__top">
              <span className="tw-space-card__folder">▣</span>
              <span className="tw-space-card__name">{space.name}</span>
              <span className={`tw-role tw-role--${space.role}`}>{space.role}</span>
            </div>
            <p className="tw-space-card__repo">{space.repo}</p>
            <div className="tw-space-card__foot">
              <span className="tw-progress">
                <span className="tw-progress__dot" />
                {space.inProgress} in progress
              </span>
              <span className="tw-muted">
                Created {space.created} · Last activity {space.lastActivity}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}